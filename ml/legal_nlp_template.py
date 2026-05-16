"""
LawLens AI — Legal NLP Integration Template

This file shows how you can later replace the demo legal-review engine with
real contract intelligence using NLP models, PDF/DOCX parsing, semantic search,
or LLM APIs.

Possible libraries:
- pypdf / pdfplumber for PDF text extraction
- python-docx for DOCX extraction
- spaCy for NER
- sentence-transformers for semantic clause matching
- scikit-learn for clause classification
- FastAPI for exposing Python inference service
"""

from dataclasses import dataclass
from typing import List, Dict


@dataclass
class ClauseFinding:
    name: str
    status: str
    confidence: float
    note: str


def extract_text_from_document(path: str) -> str:
    """
    TODO:
    - Detect file type: PDF, DOCX, TXT
    - Extract text from the document
    - Apply OCR if the document is scanned
    """
    return "Demo extracted legal document text."


def detect_clauses(text: str) -> List[ClauseFinding]:
    """
    TODO:
    Replace this rule-based placeholder with real clause classification.
    """
    required_clauses = [
        "Confidentiality",
        "Termination",
        "Limitation of Liability",
        "Governing Law",
        "Intellectual Property",
        "Dispute Resolution",
    ]

    findings = []
    for clause in required_clauses:
        found = clause.lower() in text.lower()
        findings.append(
            ClauseFinding(
                name=clause,
                status="Found" if found else "Missing",
                confidence=0.92 if found else 0.48,
                note="Detected by placeholder clause matcher.",
            )
        )
    return findings


def score_contract_risk(findings: List[ClauseFinding]) -> Dict:
    missing_count = sum(1 for item in findings if item.status == "Missing")
    risk_score = min(100, 20 + missing_count * 15)
    if risk_score >= 85:
        risk_level = "Critical"
    elif risk_score >= 65:
        risk_level = "High"
    elif risk_score >= 35:
        risk_level = "Medium"
    else:
        risk_level = "Low"

    return {
        "risk_score": risk_score,
        "risk_level": risk_level,
        "summary": "This is a placeholder risk summary. Replace with legal NLP or LLM output."
    }


def analyze_contract(path: str) -> Dict:
    text = extract_text_from_document(path)
    findings = detect_clauses(text)
    risk = score_contract_risk(findings)
    return {
        "clauses": [finding.__dict__ for finding in findings],
        **risk
    }


if __name__ == "__main__":
    print(analyze_contract("sample_contract.pdf"))
