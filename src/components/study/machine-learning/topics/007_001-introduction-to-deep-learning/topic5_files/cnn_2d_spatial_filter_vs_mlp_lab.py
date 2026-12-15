import numpy as np

# Topic 5 Lab: Demonstrating CNN 2D Spatial Filter Weight Sharing & Translation Equivariance (Pure NumPy!)
def conv2d_valid(img, kernel):
    H, W = img.shape; kh, kw = kernel.shape
    out = np.zeros((H - kh + 1, W - kw + 1))
    for i in range(out.shape[0]):
        for j in range(out.shape[1]):
            out[i, j] = np.sum(img[i:i+kh, j:j+kw] * kernel)
    return out

# Create 8x8 synthetic images: horizontal bar vs vertical bar placed at DIFFERENT shifted locations!
img_horiz_top = np.zeros((8, 8)); img_horiz_top[1, 1:6] = 1.0
img_horiz_bot = np.zeros((8, 8)); img_horiz_bot[6, 2:7] = 1.0  # Shifted far down-right!
img_vert_left = np.zeros((8, 8)); img_vert_left[1:6, 2] = 1.0

# Learned-style 3x3 Horizontal Edge/Line Kernel (ONLY 9 parameters total regardless of image resolution!):
kernel_h = np.array([
    [-1.0, -1.0, -1.0],
    [ 2.0,  2.0,  2.0],
    [-1.0, -1.0, -1.0],
])

# Global Max-Pool across spatial feature map detects horizontal bar REGARDLESS of shifted position!
score_htop = float(np.max(conv2d_valid(img_horiz_top, kernel_h)))
score_hbot = float(np.max(conv2d_valid(img_horiz_bot, kernel_h)))
score_vert = float(np.max(conv2d_valid(img_vert_left, kernel_h)))

# Compare parameter count on 1080p HD Image (1920x1080x3) -> 100 hidden neurons:
hd_pixels = 1920 * 1080 * 3
mlp_layer1_params = hd_pixels * 100
cnn_3x3_params = (3 * 3 * 3) * 100   # 100 3x3x3 Conv filters!
compression_factor = mlp_layer1_params / cnn_3x3_params

assert score_htop == score_hbot == 6.0   # Exact 100% Translation Invariant Peak Detection!
assert score_vert < 3.0                  # Strongly rejects vertical orientation!
assert compression_factor > 200000

print(f"Horizontal Bar Detection: Top={score_htop:.1f} == Shifted Bottom={score_hbot:.1f} vs Vertical={score_vert:.1f}")
print(f"1080p HD Layer-1 Params: Naive Dense MLP={mlp_layer1_params:,} vs 3x3 CNN={cnn_3x3_params:,} ({compression_factor:,.0f}x Fewer!) | PASS")
