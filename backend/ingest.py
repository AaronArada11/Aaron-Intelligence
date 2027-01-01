import re
import sys
import time
from pathlib import Path

from dotenv import load_dotenv

PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

from backend.gemini_client import get_gemini_client

load_dotenv(Path(__file__).resolve().parent / ".env")

try:
    from backend.supabase_client import get_supabase
except ImportError:
    from supabase_client import get_supabase


EMBEDDING_MODEL = "gemini-embedding-001"
MAX_EMBED_RETRIES = 4
BASE_RETRY_SECONDS = 8
MAX_CHUNK_CHARS = 2200
CHUNK_OVERLAP_CHARS = 200
MIN_BODY_CHARS = 30

_HEADING_RE = re.compile(r"^(#{1,6})\s+(.*)$")


def chunk_markdown(
    text: str,
    source_name: str,
    max_chars: int = MAX_CHUNK_CHARS,
    overlap_chars: int = CHUNK_OVERLAP_CHARS,
    min_body_chars: int = MIN_BODY_CHARS,
) -> list[str]:
    """Split Markdown into self-contained semantic chunks with heading context.

    Never emits header-only stubs: headings are buffered and attached to the
    body paragraphs that follow them, and oversized sections are split on
    paragraph boundaries with overlap while preserving the heading breadcrumb.
    """
    lines = text.splitlines()
    heading_stack: list[tuple[int, str]] = []
    sections: list[tuple[str, str]] = []
    body_lines: list[str] = []

    def _current_breadcrumb() -> str:
        if not heading_stack:
            return f"[{source_name}]"
        trail = " > ".join(title for _, title in heading_stack)
        return f"[{source_name}] {trail}"

    def _flush_section() -> None:
        body = "\n".join(body_lines).strip()
        body_lines.clear()
        if len(body) >= min_body_chars:
            sections.append((_current_breadcrumb(), body))

    for line in lines:
        match = _HEADING_RE.match(line.strip())
        if match:
            _flush_section()
            level = len(match.group(1))
            title = match.group(2).strip()
            while heading_stack and heading_stack[-1][0] >= level:
                heading_stack.pop()
            heading_stack.append((level, title))
        else:
            body_lines.append(line)

    _flush_section()

    chunks: list[str] = []
    for breadcrumb, body in sections:
        prefix = f"{breadcrumb}\n\n"
        full_section = f"{prefix}{body}"
        if len(full_section) <= max_chars:
            chunks.append(full_section)
            continue

        paragraphs = [p.strip() for p in re.split(r"\n{2,}", body) if p.strip()]
        current = ""
        budget = max(400, max_chars - len(prefix))

        for para in paragraphs:
            candidate = f"{current}\n\n{para}".strip() if current else para
            if len(candidate) <= budget:
                current = candidate
                continue

            if current:
                chunks.append(f"{prefix}{current}")
                tail = current[-overlap_chars:].strip() if overlap_chars > 0 else ""
                current = f"{tail}\n\n{para}".strip() if tail else para
            else:
                # Single oversized paragraph: hard-split cleanly
                start = 0
                step = max(200, budget - overlap_chars)
                while start < len(para):
                    piece = para[start : start + budget].strip()
                    if piece:
                        chunks.append(f"{prefix}{piece}")
                    start += step
                current = ""

        if current:
            chunks.append(f"{prefix}{current}")

    return chunks


def embed_chunk(chunk):
    for attempt in range(MAX_EMBED_RETRIES):
        try:
            result = get_gemini_client().models.embed_content(
                model=EMBEDDING_MODEL,
                contents=chunk,
                config={"task_type": "RETRIEVAL_DOCUMENT"},
            )
            return result.embeddings[0].values
        except Exception as exc:
            is_rate_limit = (
                getattr(exc, "status_code", None) == 429
                or "RESOURCE_EXHAUSTED" in str(exc)
            )
            is_final_attempt = attempt == MAX_EMBED_RETRIES - 1

            if not is_rate_limit or is_final_attempt:
                raise

            sleep_seconds = BASE_RETRY_SECONDS * (2**attempt)
            print(
                f"Rate limited by embedding API. Retrying in {sleep_seconds}s...",
                flush=True,
            )
            time.sleep(sleep_seconds)


def ingest_knowledge():
    supabase = get_supabase()
    knowledge_dir = Path(__file__).parent / "knowledge"

    for file in sorted(knowledge_dir.glob("*.md")):
        text = file.read_text(encoding="utf-8")
        chunks = chunk_markdown(text, file.name)

        # Compute all embeddings BEFORE mutating Supabase so a mid-file
        # Gemini error never leaves the table empty for this source.
        rows = [
            {
                "source": file.name,
                "chunk_id": index,
                "content": chunk,
                "embedding": embed_chunk(chunk),
            }
            for index, chunk in enumerate(chunks)
        ]

        if not rows:
            print(f"Skipped {file.name} | 0 valid chunks", flush=True)
            continue

        supabase.table("documents").delete().eq("source", file.name).execute()
        supabase.table("documents").insert(rows).execute()

        print(f"Inserted {file.name} | {len(rows)} chunks", flush=True)


def main():
    ingest_knowledge()


if __name__ == "__main__":
    main()
