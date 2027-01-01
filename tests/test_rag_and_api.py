import os
from pathlib import Path
from unittest import TestCase
from unittest.mock import patch

from pydantic import ValidationError

from backend.ingest import chunk_markdown
from backend.main import (
    ChatRequest,
    _check_rate_limit,
    _rate_limit_buckets,
)


class MarkdownChunkingTests(TestCase):
    def test_no_header_only_stubs_across_knowledge_base(self):
        knowledge_dir = Path(__file__).resolve().parents[1] / "backend" / "knowledge"
        md_files = sorted(knowledge_dir.glob("*.md"))
        self.assertGreaterEqual(len(md_files), 15)

        for md_file in md_files:
            chunks = chunk_markdown(md_file.read_text(encoding="utf-8"), md_file.name)
            self.assertTrue(chunks, f"{md_file.name} produced zero chunks")
            for chunk in chunks:
                parts = chunk.split("\n\n", 1)
                self.assertEqual(
                    len(parts),
                    2,
                    f"Chunk missing body in {md_file.name}: {chunk!r}",
                )
                breadcrumb, body = parts
                self.assertTrue(breadcrumb.startswith(f"[{md_file.name}]"))
                self.assertGreaterEqual(
                    len(body.strip()),
                    30,
                    f"Stub chunk detected in {md_file.name}: {chunk!r}",
                )
                self.assertLessEqual(
                    len(chunk),
                    2400,
                    f"Oversized chunk in {md_file.name}: {len(chunk)} chars",
                )

    def test_leadership_and_organizations_preserve_body_with_headings(self):
        sample = """# Leadership Experience

## AWS Learning Club - FEUTECH

Founded and led the AWS Learning Club at FEU Institute of Technology, organizing cloud workshops and study groups.

# School Organizations

## FEU Tech ACM Student Chapter

Active member collaborating on software engineering and competitive programming initiatives.
"""
        chunks = chunk_markdown(sample, "leadership.md")
        self.assertEqual(len(chunks), 2)
        self.assertIn("Leadership Experience > AWS Learning Club - FEUTECH", chunks[0])
        self.assertIn("Founded and led the AWS Learning Club", chunks[0])
        self.assertIn("School Organizations > FEU Tech ACM Student Chapter", chunks[1])
        self.assertIn("competitive programming", chunks[1])

    def test_long_section_splits_with_breadcrumb_and_overlap(self):
        para = "Aaron engineered a full RAG pipeline with Supabase pgvector and Langfuse observability. " * 15
        sample = f"# Projects\n\n## Aaron Intelligence\n\n{para}\n\n{para}\n\n{para}"
        chunks = chunk_markdown(sample, "projects.md", max_chars=900, overlap_chars=100)
        self.assertGreaterEqual(len(chunks), 2)
        for chunk in chunks:
            self.assertTrue(chunk.startswith("[projects.md] Projects > Aaron Intelligence"))
            self.assertLessEqual(len(chunk), 950)


class ChatHardeningTests(TestCase):
    def setUp(self):
        _rate_limit_buckets.clear()

    def test_chat_request_rejects_blank_and_oversized_messages(self):
        with self.assertRaises(ValidationError):
            ChatRequest(message="   ")
        with self.assertRaises(ValidationError):
            ChatRequest(message="a" * 1001)
        req = ChatRequest(message="  What projects has Aaron built?  ")
        self.assertEqual(req.message, "What projects has Aaron built?")

    def test_rate_limiter_enforces_window(self):
        with patch("backend.main.CHAT_RATE_LIMIT_MAX", 2), patch(
            "backend.main.CHAT_RATE_LIMIT_WINDOW_SECONDS", 60
        ):
            self.assertTrue(_check_rate_limit("1.2.3.4", now=100.0))
            self.assertTrue(_check_rate_limit("1.2.3.4", now=110.0))
            self.assertFalse(_check_rate_limit("1.2.3.4", now=120.0))
            # After window slides past first request, request succeeds again
            self.assertTrue(_check_rate_limit("1.2.3.4", now=161.0))

    def test_supabase_read_key_prefers_anon_key(self):
        from backend.retriever import _supabase_read_key

        with patch.dict(
            os.environ,
            {
                "SUPABASE_ANON_KEY": "anon-test-key",
                "SUPABASE_SERVICE_ROLE_KEY": "service-test-key",
            },
            clear=False,
        ):
            self.assertEqual(_supabase_read_key(), "anon-test-key")
