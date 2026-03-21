# # Use a lightweight Python base image
# FROM python:3.11-slim

# # Set up a new user named "user" with user ID 1000
# # Hugging Face Spaces requires a non-root user for security
# RUN useradd -m -u 1000 user

# # Switch to the new user
# USER user

# # Set home to the user's home directory
# ENV HOME=/home/user \
#     PATH=/home/user/.local/bin:$PATH

# # Set the working directory
# WORKDIR $HOME/app

# # Copy your requirements first to leverage Docker cache
# COPY --chown=user requirements.txt $HOME/app/

# # Install dependencies (PyTorch, FastAPI, sentence-transformers, etc.)
# RUN pip install --no-cache-dir -r requirements.txt

# # Copy the rest of your FastAPI code into the container
# COPY --chown=user . $HOME/app/

# # Hugging Face Spaces strictly routes traffic to port 7860
# EXPOSE 7860

# # Run Uvicorn on port 7860
# CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "7860"]






# base image 
# FROM python:3.11-slim

# # set working dir 
# WORKDIR /app

# # copy the current directory contents in the container at /app
# COPY requirements.txt /app/requirements.txt

# # install requirements.txt
# RUN pip install --no-cache-dir --upgrade -r requirements.txt

# # setup a new user (Modified for Hugging Face Spaces compatibility)
# RUN useradd -m -u 1000 user

# # switch to "user" user
# USER user

# # set home to user's home directory 
# ENV HOME=/home/user \
#     PATH=/home/user/.local/bin:$PATH

# # set working directory to users home directory 
# WORKDIR $HOME/app

# # ---> NEW: Pre-download the Hugging Face model <---
# RUN python -c "from sentence_transformers import SentenceTransformer; SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')"

# # copy current directory contents to container at $HOME/app
# COPY --chown=user . $HOME/app

# # start the fast api app at port 7860
# CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "7860"]



# Base image with Python
FROM python:3.11-slim

# Install Node.js for frontend build
RUN apt-get update && apt-get install -y nodejs npm && rm -rf /var/lib/apt/lists/*

# Set up non-root user (HF Spaces requirement)
RUN useradd -m -u 1000 user
USER user
ENV HOME=/home/user \
    PATH=/home/user/.local/bin:$PATH
WORKDIR $HOME/app

# Copy and install Python requirements first (for cache)
COPY --chown=user requirements.txt $HOME/app/
RUN pip install --no-cache-dir -r requirements.txt

# Pre-download model (as in your current file)
RUN python -c "from sentence_transformers import SentenceTransformer; SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')"

# Copy entire repo
COPY --chown=user . $HOME/app/

# Build frontend and move to static directory
WORKDIR $HOME/app/frontend
RUN npm install && npm run build
RUN mkdir -p ../static && cp -r dist/* ../static/

# Back to app root
WORKDIR $HOME/app

# Expose port 7860 (HF Spaces default)
EXPOSE 7860

# Run FastAPI (which will serve static files via app.mount)
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "7860"]