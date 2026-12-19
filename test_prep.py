"""
Hotel Room Reservation System - Technical Project Report PDF Generator
Produces a high-fidelity academic project report matching the structure,
formatting, tables, and vector diagrams of the reference software engineering report.
"""

import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, Flowable
)
from reportlab.pdfgen import canvas
from reportlab.graphics.shapes import Drawing, Rect, String, Line, Group, Polygon, Circle

# Primary Color Palette (Mirroring Reference Document)
COLOR_TEAL = colors.HexColor('#006B76')       # Section headers, accents
COLOR_TEAL_LIGHT = colors.HexColor('#E0F2F1') # Light teal accents / badges
COLOR_NAVY_DARK = colors.HexColor('#0B2545')  # Table headers, main titles
COLOR_TEXT_MAIN = colors.HexColor('#1E293B')  # Body text (Slate-800)
COLOR_TEXT_MUTED = colors.HexColor('#475569') # Secondary text (Slate-600)
COLOR_BG_LIGHT = colors.HexColor('#F8FAFC')   # Table zebra rows
COLOR_BORDER = colors.HexColor('#CBD5E1')     # Table borders (Slate-300)
COLOR_CALLOUT_BORDER = colors.HexColor('#0284C7')
COLOR_WARN_TEXT = colors.HexColor('#B45309')

class NumberedCanvas(canvas.Canvas):
    """
    Two-pass canvas to dynamically compute total pages and render
    running headers and footers matching the reference document.
    """
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, total_pages):
        page_num = self._pageNumber
        if page_num == 1:
            # Cover page - no header or footer
            return

        # Running Header
        self.saveState()
        self.setFont("Helvetica-Bold", 8)
        self.setFillColor(COLOR_TEAL)
        self.drawRightString(612 - 54, 792 - 36, "HOTEL ROOM RESERVATION SYSTEM  |  TECHNICAL PROJECT REPORT")
        
        # Header rule
        self.setStrokeColor(colors.HexColor('#CBD5E1'))
        self.setLineWidth(0.5)
        self.line(54, 792 - 42, 612 - 54, 792 - 42)

        # Running Footer
        self.setFont("Helvetica", 8.5)
        self.setFillColor(COLOR_TEXT_MUTED)
        page_str = f"Page {page_num}"
        self.drawCentredString(612 / 2.0, 36, page_str)
        self.restoreState()

print("NumberedCanvas ready")
