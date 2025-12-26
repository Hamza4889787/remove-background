"use client";

import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Container,
  Grid,
  Paper,
  Divider,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { useSession } from "next-auth/react";
import DownloadOptions from "./DownloadOptions";
import GoogleOneTap from "./auth/GoogleOneTap";

interface ImagePreviewProps {
  originalImageUrl: string;
  processedImageUrl: string;
  processedLowImageUrl: string | null;
}

const ImagePreviewPage: React.FC<ImagePreviewProps> = ({
  originalImageUrl,
  processedImageUrl,
  processedLowImageUrl,
}) => {
  const { data: session, status } = useSession();
  const [view, setView] = useState<"before" | "after">("after");
  const [showGIS, setShowGIS] = useState(false);
  const isAuthenticated = status === "authenticated";

  // Checkerboard pattern optimized for larger viewports
  const checkerboardStyle = {
    backgroundColor: "#ffffff",
    backgroundImage: `
      linear-gradient(45deg, #f0f0f0 25%, transparent 25%), 
      linear-gradient(-45deg, #f0f0f0 25%, transparent 25%), 
      linear-gradient(45deg, transparent 75%, #f0f0f0 75%), 
      linear-gradient(-45deg, transparent 75%, #f0f0f0 75%)
    `,
    backgroundSize: "20px 20px",
    backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
  };

  return (
    <Box sx={{ bgcolor: "#fff", minHeight: "100vh" }}>
      {/* --- HERO SECTION --- */}
      <Container maxWidth="xl" sx={{ pt: 10, pb: 8, textAlign: "center" }}>


        {/* EXTRA WIDE IMAGE PREVIEW COMPONENT */}
        <Paper
          elevation={0}
          sx={{
            mx: "auto",
            maxWidth: 1200, // Requested 1200px width
            width: "100%",
            borderRadius: 8,
            overflow: "hidden",
            boxShadow: "0 40px 80px rgba(0,0,0,0.1)",
            border: "1px solid #eee",
          }}
        >
          {/* Header Actions */}
          <Box sx={{ p: 2.5, borderBottom: "1px solid #eee", display: "flex", justifyContent: "center", bgcolor: "#fff" }}>
            <ToggleButtonGroup
              value={view}
              exclusive
              onChange={(_, v) => v && setView(v)}
              sx={{ bgcolor: "#f1f5f9", borderRadius: 50, p: 0.6 }}
            >
              <ToggleButton value="before" sx={{ borderRadius: 50, border: "none", px: 4, py: 0.8, textTransform: "none", fontWeight: 700 }}>
                Original
              </ToggleButton>
              <ToggleButton value="after" sx={{ borderRadius: 50, border: "none", px: 4, py: 0.8, textTransform: "none", fontWeight: 700 }}>
                Removed Background
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {/* THE STAGE: Height increased to 650px to match 1200px width */}
          <Box 
            sx={{ 
              height: 650, 
              display: "flex", 
              justifyContent: "center", 
              alignItems: "center", 
              bgcolor: "#f8fafc", 
              p: 6 // Generous padding so image doesn't touch the edges
            }}
          >
            {/* Inner Wrapper containing the image and checkerboard */}
            <Box
              sx={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                height: "100%",
                borderRadius: 4,
                overflow: "hidden", 
                boxShadow: view === "after" ? "0 20px 50px rgba(0,0,0,0.06)" : "none",
                ...(view === "after" ? checkerboardStyle : { bgcolor: "#fff" }),
              }}
            >
              <img 
                src={view === "before" ? originalImageUrl : processedImageUrl} 
                alt="AI Result" 
                style={{ 
                  display: "block",
                  width: "100%", 
                  height: "100%", 
                  objectFit: "contain", // Image fits perfectly without stretching
                  zIndex: 1 
                }} 
              />
            </Box>
          </Box>
        </Paper>

        {/* CTA AREA */}
        <Box sx={{ mt: 6 }}>
          {!isAuthenticated ? (
            <Button 
              variant="contained" 
              onClick={() => setShowGIS(true)}
              sx={{ 
                bgcolor: "#7c3aed", 
                px: 8, 
                py: 2.5, 
                borderRadius: 50, 
                fontWeight: "bold", 
                fontSize: "1.1rem",
                textTransform: "none",
                boxShadow: "0 10px 20px rgba(124, 58, 237, 0.3)",
                "&:hover": { bgcolor: "#6d28d9", transform: "translateY(-2px)" },
                transition: "all 0.2s"
              }}
            >
              Login to Download HD
            </Button>
          ) : (
            <Stack spacing={3} alignItems="center">
               <DownloadOptions imageUrl={processedImageUrl} lowImageUrl={processedLowImageUrl} />
               <Typography variant="body2" color="text.secondary" fontWeight={500}>
                 Signed in as {session?.user?.name}
               </Typography>
            </Stack>
          )}
        </Box>
      </Container>

      {/* --- STATS --- */}
      <Box sx={{ bgcolor: "#f8fafc", py: 12, borderTop: "1px solid #e2e8f0" }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} textAlign="center">
            {[["99.9%", "AI Accuracy"], ["50M+", "Processed"], ["< 1s", "Speed"], ["Free", "To Try"]].map(([stat, label]) => (
              <Grid item xs={6} md={3} key={label}>
                <Typography variant="h3" fontWeight="900" color="#7c3aed" gutterBottom>{stat}</Typography>
                <Typography variant="subtitle1" color="slate.500" fontWeight="600">{label}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* --- HOW IT WORKS --- */}
      <Container maxWidth="lg" sx={{ py: 15 }}>
        <Typography variant="h3" textAlign="center" fontWeight="900" mb={10}>Professional results in seconds</Typography>
        <Grid container spacing={8}>
          {[
            { step: "01", title: "Upload", desc: "Select any JPG, PNG, or WebP image from your device." },
            { step: "02", title: "Process", desc: "Our advanced AI identifies the subject and removes the background." },
            { step: "03", title: "Download", desc: "Export your high-quality image with a transparent background." }
          ].map((item) => (
            <Grid item xs={12} md={4} key={item.step}>
              <Box>
                <Typography variant="h1" sx={{ color: "#7c3aed", opacity: 0.1, fontWeight: 900, mb: -6 }}>{item.step}</Typography>
                <Typography variant="h5" fontWeight="800" gutterBottom sx={{ position: "relative" }}>{item.title}</Typography>
                <Typography color="text.secondary" variant="body1" lineHeight={1.8}>{item.desc}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* --- FOOTER --- */}
      <Box sx={{ bgcolor: "#0f172a", color: "#fff", pt: 12, pb: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={10}>
            <Grid item xs={12} md={5}>
              <Typography variant="h5" fontWeight="900" gutterBottom sx={{ color: "#7c3aed", letterSpacing: -1 }}>PHOTOROOM AI</Typography>
              <Typography sx={{ opacity: 0.6, maxWidth: 350, lineHeight: 1.8, mb: 4 }}>
                Transform your photos into professional assets instantly. The only background remover you'll ever need.
              </Typography>
            </Grid>
            <Grid item xs={6} md={2.5}>
              <Typography fontWeight="800" sx={{ mb: 3 }}>Product</Typography>
              <Stack spacing={2} sx={{ opacity: 0.6 }}>
                <Typography variant="body2" sx={{ cursor: 'pointer', '&:hover': { color: '#7c3aed' } }}>Features</Typography>
                <Typography variant="body2" sx={{ cursor: 'pointer', '&:hover': { color: '#7c3aed' } }}>API Access</Typography>
                <Typography variant="body2" sx={{ cursor: 'pointer', '&:hover': { color: '#7c3aed' } }}>Pricing</Typography>
              </Stack>
            </Grid>
            <Grid item xs={6} md={2.5}>
              <Typography fontWeight="800" sx={{ mb: 3 }}>Resources</Typography>
              <Stack spacing={2} sx={{ opacity: 0.6 }}>
                <Typography variant="body2" sx={{ cursor: 'pointer', '&:hover': { color: '#7c3aed' } }}>Blog</Typography>
                <Typography variant="body2" sx={{ cursor: 'pointer', '&:hover': { color: '#7c3aed' } }}>Help Center</Typography>
                <Typography variant="body2" sx={{ cursor: 'pointer', '&:hover': { color: '#7c3aed' } }}>Community</Typography>
              </Stack>
            </Grid>
          </Grid>
          <Divider sx={{ my: 8, borderColor: "rgba(255,255,255,0.05)" }} />
          <Typography variant="body2" sx={{ opacity: 0.3, textAlign: "center" }}>
            © 2025 PhotoRoom AI Clone. High-Performance AI Imagery.
          </Typography>
        </Container>
      </Box>

      {showGIS && !isAuthenticated && (
        <GoogleOneTap onSuccess={() => setShowGIS(false)} />
      )}
    </Box>
  );
};

export default ImagePreviewPage;