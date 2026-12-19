"""
Vector Diagrams for Hotel Room Reservation System Technical Report
Uses ReportLab Drawing, Rect, String, Line, Polygon to generate sharp vector diagrams.
"""

from reportlab.graphics.shapes import Drawing, Rect, String, Line, Group, Polygon, Circle
from reportlab.lib import colors

# Styling constants
TEAL_PRIMARY = colors.HexColor('#006B76')
TEAL_DARK = colors.HexColor('#004D55')
TEAL_LIGHT = colors.HexColor('#E0F2F1')
NAVY_HEADER = colors.HexColor('#0B2545')
SLATE_BORDER = colors.HexColor('#64748B')
COLOR_BORDER = colors.HexColor('#CBD5E1')
BOX_BG_BLUE = colors.HexColor('#F0F9FF')
BOX_STROKE_BLUE = colors.HexColor('#0284C7')
BOX_BG_AMBER = colors.HexColor('#FEF3C7')
BOX_STROKE_AMBER = colors.HexColor('#D97706')
TEXT_DARK = colors.HexColor('#0F172A')
TEXT_MUTED = colors.HexColor('#475569')

def draw_rounded_box(d, x, y, w, h, text, subtext="", bg_color=BOX_BG_BLUE, border_color=BOX_STROKE_BLUE, text_color=TEXT_DARK, rx=5, ry=5, font_size=8, bold=True):
    """Draws a rounded rectangular node with centered text and optional subtext."""
    d.add(Rect(x, y, w, h, rx=rx, ry=ry, fillColor=bg_color, strokeColor=border_color, strokeWidth=1))
    font_name = "Helvetica-Bold" if bold else "Helvetica"
    if subtext:
        d.add(String(x + w/2.0, y + h/2.0 + 3, text, textAnchor='middle', fontName=font_name, fontSize=font_size, fillColor=text_color))
        d.add(String(x + w/2.0, y + h/2.0 - 7, subtext, textAnchor='middle', fontName="Helvetica", fontSize=font_size - 1.5, fillColor=TEXT_MUTED))
    else:
        d.add(String(x + w/2.0, y + h/2.0 - 3, text, textAnchor='middle', fontName=font_name, fontSize=font_size, fillColor=text_color))

def draw_arrow(d, x1, y1, x2, y2, color=SLATE_BORDER, width=1):
    """Draws a line with an arrowhead pointing to (x2, y2)."""
    d.add(Line(x1, y1, x2, y2, strokeColor=color, strokeWidth=width))
    # Simple arrowhead calculation
    import math
    angle = math.atan2(y2 - y1, x2 - x1)
    arrow_len = 6
    arrow_angle = math.pi / 6 # 30 deg
    p1x = x2 - arrow_len * math.cos(angle - arrow_angle)
    p1y = y2 - arrow_len * math.sin(angle - arrow_angle)
    p2x = x2 - arrow_len * math.cos(angle + arrow_angle)
    p2y = y2 - arrow_len * math.sin(angle + arrow_angle)
    d.add(Polygon([x2, y2, p1x, p1y, p2x, p2y], fillColor=color, strokeColor=color, strokeWidth=0.5))

def draw_database_store(d, x, y, w, h, id_text, label_text):
    """Draws an open-ended rectangle representing a DFD data store."""
    d.add(Rect(x, y, w, h, rx=2, ry=2, fillColor=colors.HexColor('#F8FAFC'), strokeColor=TEAL_PRIMARY, strokeWidth=1))
    # Vertical line separating ID from name
    d.add(Line(x + 24, y, x + 24, y + h, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(x + 12, y + h/2.0 - 3, id_text, textAnchor='middle', fontName="Helvetica-Bold", fontSize=7.5, fillColor=TEAL_PRIMARY))
    d.add(String(x + 28, y + h/2.0 - 3, label_text, fontName="Helvetica", fontSize=7.5, fillColor=TEXT_DARK))

def draw_pill(d, x, y, w, h, text, subtext="", bg_color=TEAL_PRIMARY, border_color=TEAL_DARK, text_color=colors.white, font_size=7.5):
    """Draws a traditional flowchart terminator (oval / rounded pill)."""
    rx = h / 2.0
    d.add(Rect(x, y, w, h, rx=rx, ry=rx, fillColor=bg_color, strokeColor=border_color, strokeWidth=1))
    if subtext:
        d.add(String(x + w/2.0, y + h/2.0 + 2.5, text, textAnchor='middle', fontName="Helvetica-Bold", fontSize=font_size, fillColor=text_color))
        d.add(String(x + w/2.0, y + h/2.0 - 6.5, subtext, textAnchor='middle', fontName="Helvetica", fontSize=font_size - 1, fillColor=text_color))
    else:
        d.add(String(x + w/2.0, y + h/2.0 - 2.5, text, textAnchor='middle', fontName="Helvetica-Bold", fontSize=font_size, fillColor=text_color))

def draw_diamond(d, cx, cy, w, h, text, subtext="", bg_color=BOX_BG_AMBER, border_color=BOX_STROKE_AMBER, text_color=TEXT_DARK, font_size=7):
    """Draws a traditional flowchart decision diamond."""
    hw, hh = w / 2.0, h / 2.0
    pts = [cx, cy + hh, cx + hw, cy, cx, cy - hh, cx - hw, cy]
    d.add(Polygon(pts, fillColor=bg_color, strokeColor=border_color, strokeWidth=1))
    if subtext:
        d.add(String(cx, cy + 2, text, textAnchor='middle', fontName="Helvetica-Bold", fontSize=font_size, fillColor=text_color))
        d.add(String(cx, cy - 7, subtext, textAnchor='middle', fontName="Helvetica-Bold", fontSize=font_size, fillColor=text_color))
    else:
        d.add(String(cx, cy - 2.5, text, textAnchor='middle', fontName="Helvetica-Bold", fontSize=font_size, fillColor=text_color))


# ==========================================
# FIGURE 1: Proposed End-to-End Hotel Workflow (Traditional Flowchart)
# ==========================================
def get_figure_1():
    w, h = 500, 210
    d = Drawing(w, h)
    
    # Outer clean container
    d.add(Rect(0, 0, w, h, rx=6, ry=6, fillColor=colors.HexColor('#FFFFFF'), strokeColor=colors.HexColor('#CBD5E1'), strokeWidth=0.75))
    d.add(String(w/2.0, 195, "Proposed end-to-end hotel workflow", textAnchor='middle', fontName="Helvetica-Bold", fontSize=9.5, fillColor=NAVY_HEADER))

    # -------------------------------------------------------------
    # ROW 1 (Top, Left-to-Right): Guest Arrival & Booking Flow
    # -------------------------------------------------------------
    draw_pill(d, 12, 154, 62, 28, "Start /", "arrival")
    draw_arrow(d, 74, 168, 85, 168)

    draw_rounded_box(d, 85, 154, 75, 28, "Register / find", "guest record")
    draw_arrow(d, 160, 168, 171, 168)

    draw_rounded_box(d, 171, 154, 76, 28, "Book room or", "walk-in visit")
    draw_arrow(d, 247, 168, 258, 168)

    draw_rounded_box(d, 258, 154, 70, 28, "Check-in /", "queue")
    draw_arrow(d, 328, 168, 339, 168)

    draw_rounded_box(d, 339, 154, 70, 28, "Verify ID /", "details")
    draw_arrow(d, 409, 168, 420, 168)

    draw_rounded_box(d, 420, 154, 68, 28, "Room", "assignment")

    # Arrow down from Row 1 to Row 2
    draw_arrow(d, 454, 154, 454, 131)

    # -------------------------------------------------------------
    # ROW 2 (Middle, Right-to-Left): Decision Diamond & In-Stay Services
    # -------------------------------------------------------------
    draw_diamond(d, 454, 106, 74, 38, "Add-ons /", "services?")

    # Branch 'Yes' (pointing left toward service order)
    d.add(String(405, 111, "Yes", fontName="Helvetica-Bold", fontSize=7, fillColor=TEAL_PRIMARY))
    draw_arrow(d, 417, 106, 396, 106)

    draw_rounded_box(d, 314, 92, 82, 28, "Order dining /", "amenities")
    draw_arrow(d, 314, 106, 298, 106)

    draw_rounded_box(d, 214, 92, 84, 28, "Deliver service /", "verify room")
    draw_arrow(d, 214, 106, 198, 106)

    draw_rounded_box(d, 114, 92, 84, 28, "Post charge to", "guest folio")
    draw_arrow(d, 114, 106, 98, 106)

    draw_rounded_box(d, 12, 92, 86, 28, "Folio ledger", "updated")

    # Branch 'No' (Bypass curved line underneath the add-on boxes)
    d.add(String(460, 80, "No", fontName="Helvetica-Bold", fontSize=7, fillColor=colors.HexColor('#DC2626')))
    d.add(Line(454, 87, 454, 76, strokeColor=SLATE_BORDER, strokeWidth=1))
    d.add(Line(454, 76, 55, 76, strokeColor=SLATE_BORDER, strokeWidth=1))
    draw_arrow(d, 55, 76, 55, 92)

    # Arrow down from Row 2 to Row 3
    draw_arrow(d, 28, 92, 28, 64)

    # -------------------------------------------------------------
    # ROW 3 (Bottom, Left-to-Right): Checkout, Turnover & End
    # -------------------------------------------------------------
    draw_rounded_box(d, 12, 34, 115, 28, "Generate invoice /", "record payment")
    draw_arrow(d, 127, 48, 142, 48)

    draw_rounded_box(d, 142, 34, 106, 28, "Close stay /", "check-out")
    draw_arrow(d, 248, 48, 263, 48)

    draw_rounded_box(d, 263, 34, 115, 28, "Turnover room /", "clean & inspect")
    draw_arrow(d, 378, 48, 393, 48)

    draw_pill(d, 393, 34, 95, 28, "End / audit", "updated")

    # Bottom exception label
    d.add(String(w/2.0, 13, "Exception paths: identity mismatch • unavailable room • pending cleaning • payment timeout • downtime", textAnchor='middle', fontName="Helvetica-Oblique", fontSize=7, fillColor=TEXT_MUTED))

    return d


# ==========================================
# FIGURE 2: Use Case Model
# ==========================================
def get_figure_2():
    w, h = 500, 260
    d = Drawing(w, h)
    
    # Boundary box
    d.add(Rect(0, 0, w, h, rx=6, ry=6, fillColor=colors.HexColor('#FAFAFA'), strokeColor=colors.HexColor('#E2E8F0'), strokeWidth=0.75))
    
    # System Boundary
    d.add(Rect(140, 15, 220, 230, rx=8, ry=8, fillColor=colors.HexColor('#FFFFFF'), strokeColor=TEAL_PRIMARY, strokeWidth=1.5))
    d.add(String(250, 230, "Hotel Room Reservation System", textAnchor='middle', fontName="Helvetica-Bold", fontSize=9, fillColor=TEAL_PRIMARY))

    # Actors Left
    # Guest
    draw_rounded_box(d, 15, 195, 105, 30, "Guest / Traveler", bg_color=colors.HexColor('#F1F5F9'), border_color=SLATE_BORDER)
    # Front Desk Clerk
    draw_rounded_box(d, 15, 135, 105, 30, "Front Desk Clerk", bg_color=colors.HexColor('#F1F5F9'), border_color=SLATE_BORDER)
    # Hotel Manager
    draw_rounded_box(d, 15, 75, 105, 30, "Hotel Manager", bg_color=colors.HexColor('#F1F5F9'), border_color=SLATE_BORDER)
    # Cashier
    draw_rounded_box(d, 15, 20, 105, 30, "Night Auditor / Cashier", bg_color=colors.HexColor('#F1F5F9'), border_color=SLATE_BORDER)

    # Actors Right
    # Housekeeping
    draw_rounded_box(d, 380, 195, 105, 30, "Housekeeping Staff", bg_color=colors.HexColor('#F1F5F9'), border_color=SLATE_BORDER)
    # System Admin
    draw_rounded_box(d, 380, 135, 105, 30, "System Admin", bg_color=colors.HexColor('#F1F5F9'), border_color=SLATE_BORDER)
    # Payment Gateway
    draw_rounded_box(d, 380, 60, 105, 30, "Payment Gateway", bg_color=colors.HexColor('#F1F5F9'), border_color=SLATE_BORDER)

    # Use Case Ovals inside boundary
    def draw_usecase_oval(ux, uy, uw, uh, utext):
        d.add(Rect(ux, uy, uw, uh, rx=uh/2.0, ry=uh/2.0, fillColor=BOX_BG_BLUE, strokeColor=BOX_STROKE_BLUE, strokeWidth=1))
        d.add(String(ux + uw/2.0, uy + uh/2.0 - 3, utext, textAnchor='middle', fontName="Helvetica", fontSize=7.5, fillColor=TEXT_DARK))

    draw_usecase_oval(160, 195, 180, 24, "Search & Reserve Room")
    draw_usecase_oval(160, 165, 180, 24, "Check-in & Assign Room")
    draw_usecase_oval(160, 135, 180, 24, "Manage Stays & Folios")
    draw_usecase_oval(160, 105, 180, 24, "Settle Payment & Check-out")
    draw_usecase_oval(160, 75, 180, 24, "Update Housekeeping Status")
    draw_usecase_oval(160, 45, 180, 24, "Audit Logs & Master Rates")

    # Connect lines
    # Guest -> Search & Reserve
    d.add(Line(120, 210, 160, 207, strokeColor=SLATE_BORDER, strokeWidth=0.8))
    # Front desk -> Check-in, Stays, Settle
    d.add(Line(120, 150, 160, 177, strokeColor=SLATE_BORDER, strokeWidth=0.8))
    d.add(Line(120, 150, 160, 147, strokeColor=SLATE_BORDER, strokeWidth=0.8))
    d.add(Line(120, 150, 160, 117, strokeColor=SLATE_BORDER, strokeWidth=0.8))
    # Manager -> Stays, Audit
    d.add(Line(120, 90, 160, 147, strokeColor=SLATE_BORDER, strokeWidth=0.8))
    d.add(Line(120, 90, 160, 57, strokeColor=SLATE_BORDER, strokeWidth=0.8))
    # Cashier -> Settle Payment
    d.add(Line(120, 35, 160, 117, strokeColor=SLATE_BORDER, strokeWidth=0.8))

    # Housekeeping -> Housekeeping status
    d.add(Line(380, 210, 340, 87, strokeColor=SLATE_BORDER, strokeWidth=0.8))
    # Admin -> Audit Logs & Master Rates
    d.add(Line(380, 150, 340, 57, strokeColor=SLATE_BORDER, strokeWidth=0.8))
    # Gateway -> Settle Payment
    d.add(Line(380, 75, 340, 117, strokeColor=SLATE_BORDER, strokeWidth=0.8))

    return d


# ==========================================
# FIGURE 3(a): Core ERD (A) - Guest, Room & Reservation
# ==========================================
def get_figure_3a():
    w, h = 500, 210
    d = Drawing(w, h)
    d.add(Rect(0, 0, w, h, rx=6, ry=6, fillColor=colors.HexColor('#FAFAFA'), strokeColor=colors.HexColor('#E2E8F0'), strokeWidth=0.75))
    d.add(String(w/2.0, 195, "Core ERD (A) - Guest, Room Categories, Rooms and Reservations", textAnchor='middle', fontName="Helvetica-Bold", fontSize=8.5, fillColor=NAVY_HEADER))

    def draw_entity(x, y, ew, eh, name, fields):
        d.add(Rect(x, y, ew, eh, rx=3, ry=3, fillColor=colors.white, strokeColor=NAVY_HEADER, strokeWidth=1))
        # Header banner
        d.add(Rect(x, y + eh - 16, ew, 16, rx=3, ry=3, fillColor=NAVY_HEADER, strokeColor=NAVY_HEADER))
        d.add(String(x + ew/2.0, y + eh - 12, name, textAnchor='middle', fontName="Helvetica-Bold", fontSize=7.5, fillColor=colors.white))
        # Fields
        for i, f in enumerate(fields):
            fy = y + eh - 28 - (i * 10)
            d.add(String(x + 5, fy, f, fontName="Courier", fontSize=6.5, fillColor=TEXT_DARK))

    # GUEST
    draw_entity(15, 110, 105, 65, "GUEST", ["PK guest_id", "first_name, last_name", "email, phone", "id_proof_type, num"])
    # ROOM_CATEGORY
    draw_entity(195, 110, 110, 65, "ROOM_CATEGORY", ["PK category_id", "category_name", "base_price, max_adults", "total_inventory"])
    # ROOM
    draw_entity(370, 110, 110, 65, "ROOM", ["PK room_id", "FK category_id", "room_number, floor", "status (Clean/Dirty/Occ)"])

    # RESERVATION
    draw_entity(100, 15, 120, 75, "RESERVATION", ["PK reservation_id", "FK guest_id", "FK category_id", "check_in_date, out_date", "total_amount, status"])

    # STAY_RECORD
    draw_entity(280, 15, 120, 75, "STAY_RECORD", ["PK stay_id", "FK reservation_id", "FK room_id", "actual_check_in, out", "keycard_code, status"])

    # Relationships lines
    # GUEST (1) -> RESERVATION (N)
    d.add(Line(67, 110, 120, 90, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(85, 100, "1 : N", fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))

    # CATEGORY (1) -> ROOM (N)
    d.add(Line(305, 142, 370, 142, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(330, 145, "1 : N", fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))

    # CATEGORY (1) -> RESERVATION (N)
    d.add(Line(230, 110, 200, 90, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(218, 98, "1 : N", fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))

    # RESERVATION (1) -> STAY_RECORD (0..1)
    d.add(Line(220, 52, 280, 52, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(245, 56, "1 : 0..1", fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))

    # ROOM (1) -> STAY_RECORD (N)
    d.add(Line(400, 110, 370, 90, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(390, 98, "1 : N", fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))

    return d


# ==========================================
# FIGURE 3(b): Core ERD (B) - Billing, Invoices & Payments
# ==========================================
def get_figure_3b():
    w, h = 500, 180
    d = Drawing(w, h)
    d.add(Rect(0, 0, w, h, rx=6, ry=6, fillColor=colors.HexColor('#FAFAFA'), strokeColor=colors.HexColor('#E2E8F0'), strokeWidth=0.75))
    d.add(String(w/2.0, 165, "Core ERD (B) - Folios, Charges, Payments and Housekeeping Logs", textAnchor='middle', fontName="Helvetica-Bold", fontSize=8.5, fillColor=NAVY_HEADER))

    def draw_entity(x, y, ew, eh, name, fields):
        d.add(Rect(x, y, ew, eh, rx=3, ry=3, fillColor=colors.white, strokeColor=NAVY_HEADER, strokeWidth=1))
        d.add(Rect(x, y + eh - 16, ew, 16, rx=3, ry=3, fillColor=NAVY_HEADER, strokeColor=NAVY_HEADER))
        d.add(String(x + ew/2.0, y + eh - 12, name, textAnchor='middle', fontName="Helvetica-Bold", fontSize=7.5, fillColor=colors.white))
        for i, f in enumerate(fields):
            fy = y + eh - 28 - (i * 10)
            d.add(String(x + 5, fy, f, fontName="Courier", fontSize=6.5, fillColor=TEXT_DARK))

    # FOLIO
    draw_entity(25, 80, 120, 70, "FOLIO", ["PK folio_id", "FK stay_id", "total_charges, tax", "total_paid, balance", "status (Open/Closed)"])

    # FOLIO_CHARGE
    draw_entity(190, 80, 120, 70, "FOLIO_CHARGE", ["PK charge_id", "FK folio_id", "charge_type (Room/Food/Spa)", "amount, tax_rate", "posted_at, staff_id"])

    # PAYMENT
    draw_entity(355, 80, 120, 70, "PAYMENT", ["PK payment_id", "FK folio_id", "amount, payment_mode", "transaction_ref, status", "idempotency_key"])

    # HOUSEKEEPING_LOG
    draw_entity(190, 5, 120, 60, "HOUSEKEEPING_LOG", ["PK log_id", "FK room_id", "previous_status, new_status", "cleaned_by, inspected_by"])

    # Relationships
    # FOLIO (1) -> FOLIO_CHARGE (N)
    d.add(Line(145, 115, 190, 115, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(165, 118, "1 : N", fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))

    # FOLIO (1) -> PAYMENT (N)
    d.add(Line(310, 115, 355, 115, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(330, 118, "1 : N", fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))

    # Notes
    d.add(String(w/2.0, 15, "Payment events are strictly idempotent; Folio balances reconcile: Total Charges + Taxes = Total Paid + Outstanding", textAnchor='middle', fontName="Helvetica-Oblique", fontSize=7, fillColor=TEXT_MUTED))

    return d


# ==========================================
# FIGURE 4: Context DFD (Level 0)
# ==========================================
def get_figure_4():
    w, h = 500, 180
    d = Drawing(w, h)
    d.add(Rect(0, 0, w, h, rx=6, ry=6, fillColor=colors.HexColor('#FAFAFA'), strokeColor=colors.HexColor('#E2E8F0'), strokeWidth=0.75))
    d.add(String(w/2.0, 165, "Context DFD (Level 0) - Hotel Reservation System Boundary & External Flows", textAnchor='middle', fontName="Helvetica-Bold", fontSize=8.5, fillColor=NAVY_HEADER))

    # Central System Bubble
    d.add(Rect(180, 50, 140, 80, rx=40, ry=40, fillColor=TEAL_PRIMARY, strokeColor=TEAL_DARK, strokeWidth=1.5))
    d.add(String(250, 95, "HOTEL ROOM", textAnchor='middle', fontName="Helvetica-Bold", fontSize=8.5, fillColor=colors.white))
    d.add(String(250, 83, "RESERVATION SYSTEM", textAnchor='middle', fontName="Helvetica-Bold", fontSize=8, fillColor=colors.white))
    d.add(String(250, 71, "(Process 0)", textAnchor='middle', fontName="Helvetica", fontSize=7, fillColor=TEAL_LIGHT))

    # External Entities
    # Left: Guest / Traveler
    draw_rounded_box(d, 15, 65, 80, 45, "Guest /", "Traveler", bg_color=BOX_BG_BLUE, border_color=BOX_STROKE_BLUE)
    draw_arrow(d, 95, 95, 175, 95)
    d.add(String(135, 99, "booking request / dates", textAnchor='middle', fontName="Helvetica", fontSize=5.5, fillColor=TEXT_DARK))
    draw_arrow(d, 175, 75, 95, 75)
    d.add(String(135, 67, "voucher / confirmation", textAnchor='middle', fontName="Helvetica", fontSize=5.5, fillColor=TEXT_DARK))

    # Right: Hotel Staff (Front Desk, Housekeeping)
    draw_rounded_box(d, 405, 65, 80, 45, "Hotel Staff", "(Front Desk / Housekeeping)", bg_color=BOX_BG_BLUE, border_color=BOX_STROKE_BLUE)
    draw_arrow(d, 405, 95, 325, 95)
    d.add(String(365, 99, "room status / check-in", textAnchor='middle', fontName="Helvetica", fontSize=5.5, fillColor=TEXT_DARK))
    draw_arrow(d, 325, 75, 405, 75)
    d.add(String(365, 67, "manifest / folios / queues", textAnchor='middle', fontName="Helvetica", fontSize=5.5, fillColor=TEXT_DARK))

    # Top: Hotel Administrator
    draw_rounded_box(d, 210, 138, 80, 22, "Hotel Admin", bg_color=BOX_BG_BLUE, border_color=BOX_STROKE_BLUE)
    draw_arrow(d, 235, 138, 235, 130)
    draw_arrow(d, 265, 130, 265, 138)
    d.add(String(215, 133, "config", fontName="Helvetica", fontSize=5, fillColor=TEXT_DARK))
    d.add(String(270, 133, "audit / KPIs", fontName="Helvetica", fontSize=5, fillColor=TEXT_DARK))

    # Bottom: Payment Gateway
    draw_rounded_box(d, 205, 5, 90, 25, "Payment Gateway", "(Optional API)", bg_color=BOX_BG_AMBER, border_color=BOX_STROKE_AMBER)
    draw_arrow(d, 235, 50, 235, 30)
    draw_arrow(d, 265, 30, 265, 50)
    d.add(String(205, 38, "auth req", fontName="Helvetica", fontSize=5, fillColor=TEXT_DARK))
    d.add(String(270, 38, "token / webhook", fontName="Helvetica", fontSize=5, fillColor=TEXT_DARK))

    return d


# ==========================================
# FIGURE 5: Level 1 DFD - Major Processes & Stores
# ==========================================
def get_figure_5():
    w, h = 500, 220
    d = Drawing(w, h)
    d.add(Rect(0, 0, w, h, rx=6, ry=6, fillColor=colors.HexColor('#FAFAFA'), strokeColor=colors.HexColor('#E2E8F0'), strokeWidth=0.75))
    d.add(String(w/2.0, 205, "Level 1 DFD - Major Processes and Persistent Data Stores", textAnchor='middle', fontName="Helvetica-Bold", fontSize=8.5, fillColor=NAVY_HEADER))

    def draw_proc(x, y, pw, ph, num, title):
        d.add(Rect(x, y, pw, ph, rx=ph/2.0, ry=ph/2.0, fillColor=BOX_BG_BLUE, strokeColor=BOX_STROKE_BLUE, strokeWidth=1))
        d.add(String(x + pw/2.0, y + ph/2.0 + 3, num, textAnchor='middle', fontName="Helvetica-Bold", fontSize=7, fillColor=TEAL_PRIMARY))
        d.add(String(x + pw/2.0, y + ph/2.0 - 6, title, textAnchor='middle', fontName="Helvetica", fontSize=6.5, fillColor=TEXT_DARK))

    # Processes
    draw_proc(10, 130, 85, 45, "1.0", "Guest & Identity")
    draw_proc(105, 130, 90, 45, "2.0", "Room Reservation")
    draw_proc(205, 130, 90, 45, "3.0", "Front-Desk & Stays")
    draw_proc(305, 130, 90, 45, "4.0", "Folio & Payments")
    draw_proc(405, 130, 85, 45, "5.0", "Admin & Audits")

    # Data Stores Below
    draw_database_store(d, 10, 45, 110, 30, "D1", "Guest / Staff Master")
    draw_database_store(d, 130, 45, 110, 30, "D2", "Room & Inventory")
    draw_database_store(d, 250, 45, 110, 30, "D3", "Reservation Records")
    draw_database_store(d, 370, 45, 120, 30, "D4", "Folios & Payment Ledger")

    # Connect lines
    draw_arrow(d, 52, 130, 52, 75)
    draw_arrow(d, 150, 130, 150, 75)
    draw_arrow(d, 175, 130, 280, 75)
    draw_arrow(d, 250, 130, 290, 75)
    draw_arrow(d, 350, 130, 400, 75)

    d.add(String(w/2.0, 15, "D1-D4 are transactional data stores; every transaction validates authorization and logs audit events in D5/D6", textAnchor='middle', fontName="Helvetica-Oblique", fontSize=6.5, fillColor=TEXT_MUTED))

    return d


# ==========================================
# FIGURE 6: Level 2 DFD - Room Reservation
# ==========================================
def get_figure_6():
    w, h = 500, 170
    d = Drawing(w, h)
    d.add(Rect(0, 0, w, h, rx=6, ry=6, fillColor=colors.HexColor('#FAFAFA'), strokeColor=colors.HexColor('#E2E8F0'), strokeWidth=0.75))
    d.add(String(w/2.0, 155, "Level 2 DFD - Decomposition of Process 2.0: Room Reservation & Allocation", textAnchor='middle', fontName="Helvetica-Bold", fontSize=8.5, fillColor=NAVY_HEADER))

    def draw_subproc(x, y, w, h, id_str, title_str):
        d.add(Rect(x, y, w, h, rx=6, ry=6, fillColor=BOX_BG_BLUE, strokeColor=BOX_STROKE_BLUE, strokeWidth=1))
        d.add(String(x + w/2.0, y + h/2.0 + 3, id_str, textAnchor='middle', fontName="Helvetica-Bold", fontSize=7, fillColor=TEAL_PRIMARY))
        d.add(String(x + w/2.0, y + h/2.0 - 7, title_str, textAnchor='middle', fontName="Helvetica", fontSize=6.5, fillColor=TEXT_DARK))

    draw_subproc(10, 85, 85, 42, "2.1 Validate", "Dates & Guests")
    draw_arrow(d, 95, 106, 108, 106)

    draw_subproc(110, 85, 85, 42, "2.2 Query", "Category Buckets")
    draw_arrow(d, 195, 106, 208, 106)

    draw_subproc(210, 85, 85, 42, "2.3 Acquire", "Distributed Lock")
    draw_arrow(d, 295, 106, 308, 106)

    draw_subproc(310, 85, 85, 42, "2.4 Apply", "Dynamic Rate/Taxes")
    draw_arrow(d, 395, 106, 408, 106)

    draw_subproc(410, 85, 80, 42, "2.5 Commit", "Reservation & QR")

    # Data stores below
    draw_database_store(d, 60, 20, 160, 28, "D2", "Room Inventory Master")
    draw_database_store(d, 280, 20, 160, 28, "D3", "Reservation Persistence")

    draw_arrow(d, 152, 85, 140, 48)
    draw_arrow(d, 252, 85, 290, 48)
    draw_arrow(d, 450, 85, 380, 48)

    return d


# ==========================================
# FIGURE 7: Level 3 DFD - Reservation Locking
# ==========================================
def get_figure_7():
    w, h = 500, 160
    d = Drawing(w, h)
    d.add(Rect(0, 0, w, h, rx=6, ry=6, fillColor=colors.HexColor('#FAFAFA'), strokeColor=colors.HexColor('#E2E8F0'), strokeWidth=0.75))
    d.add(String(w/2.0, 145, "Level 3 DFD - Decomposition of Process 2.3: Room Availability & Reservation Locking", textAnchor='middle', fontName="Helvetica-Bold", fontSize=8.5, fillColor=NAVY_HEADER))

    def draw_l3_proc(x, y, w, h, id_str, line1, line2=""):
        d.add(Rect(x, y, w, h, rx=4, ry=4, fillColor=BOX_BG_BLUE, strokeColor=BOX_STROKE_BLUE, strokeWidth=1))
        d.add(String(x + w/2.0, y + h - 10, id_str, textAnchor='middle', fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))
        d.add(String(x + w/2.0, y + h - 20, line1, textAnchor='middle', fontName="Helvetica", fontSize=6, fillColor=TEXT_DARK))
        if line2:
            d.add(String(x + w/2.0, y + h - 28, line2, textAnchor='middle', fontName="Helvetica", fontSize=6, fillColor=TEXT_MUTED))

    draw_l3_proc(10, 75, 85, 45, "2.3.1 Session Check", "Verify Token", "& Identity")
    draw_arrow(d, 95, 97, 108, 97)

    draw_l3_proc(110, 75, 85, 45, "2.3.2 Atomic Query", "SELECT ... FOR", "UPDATE lock")
    draw_arrow(d, 195, 97, 208, 97)

    draw_l3_proc(210, 75, 85, 45, "2.3.3 Set TTL Lock", "10-min Redis", "Distributed Key")
    draw_arrow(d, 295, 97, 308, 97)

    draw_l3_proc(310, 75, 85, 45, "2.3.4 Decr Inventory", "Reserve 1 Unit", "In Category")
    draw_arrow(d, 395, 97, 408, 97)

    draw_l3_proc(410, 75, 80, 45, "2.3.5 Issue Hold Token", "Return Temporary", "Lock Token")

    # Data stores below
    draw_database_store(d, 90, 15, 140, 28, "M1", "Redis Distributed Lock Cache")
    draw_database_store(d, 270, 15, 140, 28, "D2", "PostgreSQL Room Inventory")

    draw_arrow(d, 252, 75, 160, 43)
    draw_arrow(d, 352, 75, 340, 43)

    return d


# ==========================================
# FIGURE 8: UML Class Diagram
# ==========================================
def get_figure_8():
    w, h = 500, 260
    d = Drawing(w, h)
    d.add(Rect(0, 0, w, h, rx=6, ry=6, fillColor=colors.HexColor('#FAFAFA'), strokeColor=colors.HexColor('#E2E8F0'), strokeWidth=0.75))
    d.add(String(w/2.0, 245, "UML-Style Class Diagram - Principal Domain Objects", textAnchor='middle', fontName="Helvetica-Bold", fontSize=8.5, fillColor=NAVY_HEADER))

    def draw_uml_class(x, y, cw, ch, name, attrs, methods):
        d.add(Rect(x, y, cw, ch, rx=3, ry=3, fillColor=colors.white, strokeColor=NAVY_HEADER, strokeWidth=1))
        # Class title
        d.add(Rect(x, y + ch - 15, cw, 15, rx=3, ry=3, fillColor=NAVY_HEADER, strokeColor=NAVY_HEADER))
        d.add(String(x + cw/2.0, y + ch - 11, name, textAnchor='middle', fontName="Helvetica-Bold", fontSize=7, fillColor=colors.white))
        
        # Attributes
        cur_y = y + ch - 24
        for a in attrs:
            d.add(String(x + 4, cur_y, a, fontName="Courier", fontSize=5.5, fillColor=TEXT_DARK))
            cur_y -= 8.5
        
        # Dividing line
        d.add(Line(x, cur_y + 2, x + cw, cur_y + 2, strokeColor=COLOR_BORDER, strokeWidth=0.5))
        cur_y -= 6

        # Methods
        for m in methods:
            d.add(String(x + 4, cur_y, m, fontName="Courier-Oblique", fontSize=5.5, fillColor=TEAL_PRIMARY))
            cur_y -= 8.5

    # Classes:
    # Guest
    draw_uml_class(15, 135, 110, 95, "Guest", 
                   ["- guestId: UUID", "- email: String", "- phone: String", "- idType: String"], 
                   ["+ register()", "+ updateProfile()", "+ viewBookings()"])

    # Reservation
    draw_uml_class(195, 135, 115, 95, "Reservation", 
                   ["- resId: UUID", "- checkIn: Date", "- checkOut: Date", "- status: ResStatus", "- totalAmount: Decimal"], 
                   ["+ holdRoomLock()", "+ confirmBooking()", "+ cancelBooking()", "+ calculateTaxes()"])

    # RoomCategory
    draw_uml_class(375, 135, 110, 95, "RoomCategory", 
                   ["- categoryId: UUID", "- name: String", "- basePrice: Decimal", "- totalUnits: int"], 
                   ["+ checkAvailability()", "+ lockUnit()", "+ releaseUnit()"])

    # StayRecord
    draw_uml_class(15, 15, 110, 95, "StayRecord", 
                   ["- stayId: UUID", "- actualCheckIn: DateTime", "- keycardCode: String", "- status: StayStatus"], 
                   ["+ checkInGuest()", "+ checkOutGuest()", "+ swapRoom()"])

    # Folio
    draw_uml_class(195, 15, 115, 95, "Folio", 
                   ["- folioId: UUID", "- subtotal: Decimal", "- taxTotal: Decimal", "- balance: Decimal", "- status: FolioStatus"], 
                   ["+ postCharge()", "+ recordPayment()", "+ settleAndClose()", "+ printInvoice()"])

    # StaffUser
    draw_uml_class(375, 15, 110, 95, "StaffUser", 
                   ["- staffId: UUID", "- role: UserRole", "- active: boolean"], 
                   ["+ authenticate()", "+ authorizeAction()", "+ auditLog()"])

    # Association lines
    # Guest (1) -- Reservation (N)
    d.add(Line(125, 180, 195, 180, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(160, 184, "1 : N", fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))

    # Reservation (N) -- RoomCategory (1)
    d.add(Line(310, 180, 375, 180, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(340, 184, "N : 1", fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))

    # Reservation (1) -- StayRecord (0..1)
    d.add(Line(210, 135, 70, 110, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(130, 120, "1 : 0..1", fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))

    # StayRecord (1) -- Folio (1)
    d.add(Line(125, 62, 195, 62, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(160, 66, "1 : 1", fontName="Helvetica-Bold", fontSize=6.5, fillColor=TEAL_PRIMARY))

    # StaffUser -- Folio
    d.add(Line(375, 62, 310, 62, strokeColor=TEAL_PRIMARY, strokeWidth=1))
    d.add(String(340, 66, "manages", fontName="Helvetica", fontSize=6, fillColor=TEXT_MUTED))

    return d

print("All 8 vector diagrams defined successfully!")
