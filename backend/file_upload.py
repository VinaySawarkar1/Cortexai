import os
import shutil
from pathlib import Path
from typing import Optional
from fastapi import UploadFile, HTTPException
from PIL import Image
import uuid

# Create uploads directory
ROOT_DIR = Path(__file__).parent
UPLOAD_DIR = ROOT_DIR / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

# Subdirectories
IMAGES_DIR = UPLOAD_DIR / "images"
FILES_DIR = UPLOAD_DIR / "files"
RESUMES_DIR = UPLOAD_DIR / "resumes"
VIDEOS_DIR = UPLOAD_DIR / "videos"

IMAGES_DIR.mkdir(exist_ok=True)
FILES_DIR.mkdir(exist_ok=True)
RESUMES_DIR.mkdir(exist_ok=True)
VIDEOS_DIR.mkdir(exist_ok=True)

# Allowed file types
ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".webp"}
ALLOWED_FILE_EXTENSIONS = {".pdf", ".doc", ".docx", ".txt"}
ALLOWED_VIDEO_EXTENSIONS = {".mp4", ".avi", ".mov", ".wmv", ".flv", ".webm", ".mkv"}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB
MAX_VIDEO_SIZE = 100 * 1024 * 1024  # 100MB for videos

def validate_file_size(file: UploadFile):
    """Validate file size"""
    if file.size > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail=f"File too large. Maximum size is {MAX_FILE_SIZE / 1024 / 1024}MB"
        )

def validate_image_file(file: UploadFile):
    """Validate image file"""
    validate_file_size(file)
    file_extension = Path(file.filename).suffix.lower()
    if file_extension not in ALLOWED_IMAGE_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type. Allowed types: {', '.join(ALLOWED_IMAGE_EXTENSIONS)}"
        )

def validate_video_file(file: UploadFile):
    """Validate video file"""
    if file.size > MAX_VIDEO_SIZE:
        raise HTTPException(
            status_code=413,
            detail=f"Video too large. Maximum size is {MAX_VIDEO_SIZE / 1024 / 1024}MB"
        )
    file_extension = Path(file.filename).suffix.lower()
    if file_extension not in ALLOWED_VIDEO_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid video type. Allowed types: {', '.join(ALLOWED_VIDEO_EXTENSIONS)}"
        )

async def save_video(file: UploadFile) -> str:
    """Save uploaded video and return URL"""
    validate_video_file(file)
    
    # Generate unique filename
    file_extension = Path(file.filename).suffix.lower()
    unique_filename = f"{uuid.uuid4()}{file_extension}"
    file_path = VIDEOS_DIR / unique_filename
    
    # Save file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Return URL path
    return f"/uploads/videos/{unique_filename}"

async def save_image(file: UploadFile, compress: bool = True) -> str:
    """Save uploaded image and return URL"""
    validate_image_file(file)
    
    # Generate unique filename
    file_extension = Path(file.filename).suffix.lower()
    unique_filename = f"{uuid.uuid4()}{file_extension}"
    file_path = IMAGES_DIR / unique_filename
    
    # Save file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Compress image if needed
    if compress and file_extension in [".jpg", ".jpeg", ".png"]:
        try:
            with Image.open(file_path) as img:
                # Convert to RGB if PNG with transparency
                if img.mode in ("RGBA", "P"):
                    img = img.convert("RGB")
                
                # Resize if too large
                max_size = (1200, 1200)
                img.thumbnail(max_size, Image.Resampling.LANCZOS)
                
                # Save with compression
                quality = 85 if file_extension in [".jpg", ".jpeg"] else None
                img.save(file_path, optimize=True, quality=quality)
        except Exception as e:
            print(f"Image compression error: {e}")
    
    # Return URL path
    return f"/uploads/images/{unique_filename}"

async def save_document(file: UploadFile, folder: str = "files") -> str:
    """Save uploaded document and return URL"""
    validate_document_file(file)
    
    # Choose directory based on folder parameter
    if folder == "resumes":
        target_dir = RESUMES_DIR
    else:
        target_dir = FILES_DIR
    
    # Generate unique filename
    file_extension = Path(file.filename).suffix.lower()
    unique_filename = f"{uuid.uuid4()}{file_extension}"
    file_path = target_dir / unique_filename
    
    # Save file
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Return URL path
    return f"/uploads/{folder}/{unique_filename}"

def delete_file(file_url: str) -> bool:
    """Delete file from disk"""
    try:
        if file_url.startswith("/uploads/"):
            file_path = UPLOAD_DIR / file_url[9:]  # Remove "/uploads/" prefix
            if file_path.exists():
                file_path.unlink()
                return True
    except Exception as e:
        print(f"File deletion error: {e}")
    return False

def get_file_info(file_url: str) -> Optional[dict]:
    """Get file information"""
    try:
        if file_url.startswith("/uploads/"):
            file_path = UPLOAD_DIR / file_url[9:]
            if file_path.exists():
                stat = file_path.stat()
                return {
                    "filename": file_path.name,
                    "size": stat.st_size,
                    "created": stat.st_ctime,
                    "modified": stat.st_mtime
                }
    except Exception as e:
        print(f"File info error: {e}")
    return None