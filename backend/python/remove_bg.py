from rembg import remove, new_session
from PIL import Image, ImageFilter, ImageEnhance
from io import BytesIO
import base64, sys, traceback, json

try:
    input_bytes = sys.stdin.buffer.read()
    image = Image.open(BytesIO(input_bytes)).convert("RGBA")

    # -------------------------
    # BACKGROUND REMOVAL
    # -------------------------
    session = new_session("u2net")
    result = remove(image, session=session)

    # -------------------------
    # SHARPNESS IMPROVEMENT
    # -------------------------

    # 1. Edge sharpening (safe for all images)
    result = result.filter(
        ImageFilter.UnsharpMask(
            radius=2,
            percent=140,
            threshold=3
        )
    )

    # 2. Alpha channel cleanup (clean edges)
    r, g, b, a = result.split()
    a = a.filter(ImageFilter.GaussianBlur(radius=0.5))
    a = ImageEnhance.Contrast(a).enhance(1.15)
    result = Image.merge("RGBA", (r, g, b, a))

    # 3. Tiny contrast boost (visual pop)
    result = ImageEnhance.Contrast(result).enhance(1.05)

    # -------------------------
    # HD OUTPUT
    # -------------------------
    hd_buffer = BytesIO()
    result.save(hd_buffer, "PNG", optimize=True)
    hd_base64 = base64.b64encode(hd_buffer.getvalue()).decode()

    # -------------------------
    # LOW QUALITY PREVIEW
    # -------------------------
    low_img = result.copy()

    max_width = 800
    w, h = low_img.size
    if w > max_width:
        new_height = int(h * (max_width / w))
        low_img = low_img.resize((max_width, new_height), Image.LANCZOS)

    low_img = low_img.filter(ImageFilter.GaussianBlur(radius=1.5))

    low_buffer = BytesIO()
    low_img.save(low_buffer, "WEBP", quality=30)
    low_base64 = base64.b64encode(low_buffer.getvalue()).decode()

    # -------------------------
    # RETURN JSON
    # -------------------------
    output = {
        "hd": f"data:image/png;base64,{hd_base64}",
        "low": f"data:image/webp;base64,{low_base64}"
    }

    sys.stdout.buffer.write(json.dumps(output).encode())

except Exception:
    traceback.print_exc()
    sys.exit(1)

















# from rembg import remove, new_session
# from PIL import Image
# import sys
# from io import BytesIO
# import traceback

# try:
#     # Read image from stdin
#     input_bytes = sys.stdin.buffer.read()
#     image = Image.open(BytesIO(input_bytes)).convert("RGBA")

#     # Use HD U2NET model
#     session = new_session("u2net")
#     result = remove(image, session=session)

#     # Save output to buffer
#     output_buffer = BytesIO()
#     result.save(output_buffer, "PNG")

#     # Write processed image to stdout
#     sys.stdout.buffer.write(output_buffer.getvalue())

# except Exception as e:
#     traceback.print_exc()
#     sys.exit(1)
