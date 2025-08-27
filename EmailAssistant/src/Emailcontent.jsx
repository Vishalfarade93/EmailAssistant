import React, { useState } from "react";
import axios from "axios";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Typography,
  Paper,
  CircularProgress,
  Divider,
  Stack,
} from "@mui/material";
import PaletteIcon from "@mui/icons-material/Palette";
import EmailIcon from "@mui/icons-material/Email";

// Add colors to your tones (corrected "Sarcastic" spelling too)
const tones = [
    { value: "formal", label: "Formal", color: "#008800" },          
  { value: "polite", label: "Polite", color: "#00C400" },         
  { value: "concise", label: "Concise", color: "#00FF23" },           
  { value: "appreciative", label: "Appreciative", color: "#0094B7" },
  { value: "sarcastic", label: "Sarcastic", color: "#0096c8d1" },   
  { value: "apologetic", label: "Apologetic", color: "#F67E86" },  
  { value: "regretful", label: "Regretful Decline", color: "#FF2B2A" }, 
];


export default function EmailReplyFrontend() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState(tones[0].value);
  const [generatedReply, setGeneratedReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!emailContent.trim()) {
      setError("Please enter the email content.");
      return;
    }
    setError("");
    setLoading(true);
    setGeneratedReply("");

    try {
      const response = await axios.post("http://localhost:8080/api/email/generate", {
        emailContent,
        tone,
      });
      setGeneratedReply(response.data.reply);
    } catch (err) {
      setError("Failed to generate reply. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setEmailContent("");
    setGeneratedReply("");
    setError("");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#eaf0f8",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
      }}
    >
      <Paper elevation={8} sx={{ p: 5, borderRadius: 3, width: "100%", maxWidth: 600 }}>
        <Box mb={3} textAlign="center">
          <EmailIcon color="primary" fontSize="large" />
          <Typography variant="h4" fontWeight={700} mt={1} gutterBottom>
            Email Reply Generator
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Enter the email content and select the tone to generate your reply.
          </Typography>
        </Box>

        <TextField
          label="Email Content"
          multiline
          minRows={6}
          maxRows={12}
          fullWidth
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
          variant="outlined"
          margin="normal"
          required
          disabled={loading}
          InputProps={{
            style: { background: "#fff" },
          }}
        />

        <FormControl fullWidth margin="normal" disabled={loading}>
          <InputLabel id="tone-label">
            <PaletteIcon fontSize="small" sx={{ mr: 1 }} />
            Tone
          </InputLabel>
          <Select
            labelId="tone-label"
            value={tone}
            label="Tone"
            onChange={(e) => setTone(e.target.value)}
            MenuProps={{
              PaperProps: {
                sx: { maxHeight: 300 },
              },
            }}
          >
            {tones.map(({ value, label, color }) => (
              <MenuItem
                key={value}
                value={value}
                sx={{
                  color: "#fff",
                  bgcolor: color,
                  "&.Mui-selected": { bgcolor: color + " !important" },
                  "&:hover": { bgcolor: color, opacity: 0.85 },
                }}
              >
                {label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {error && (
          <Typography color="error" sx={{ mt: 1, mb: 2 }} role="alert">
            {error}
          </Typography>
        )}

        <Stack direction="row" spacing={2} justifyContent="space-between" mt={3}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            onClick={handleGenerate}
            disabled={loading || !emailContent.trim()}
            startIcon={loading && <CircularProgress size={20} color="inherit" />}
          >
            {loading ? "Generating..." : "Generate Reply"}
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            size="large"
            fullWidth
            onClick={handleClear}
            disabled={loading && !emailContent && !generatedReply}
          >
            Clear
          </Button>
        </Stack>

        <Divider sx={{ my: 4 }} />

        <Typography variant="h6" gutterBottom>
          Generated Reply
        </Typography>

        <Box
          sx={{
            bgcolor: "#fff",
            p: 3,
            borderRadius: 2,
            minHeight: 140,
            whiteSpace: "pre-wrap",
            fontFamily: `"Roboto", "Helvetica", "Arial", sans-serif`,
            fontSize: "1rem",
            border: generatedReply ? "1px solid #3f51b5" : "1px dashed #9e9e9e",
            color: generatedReply ? "#212121" : "#9e9e9e",
          }}
          aria-label="Generated Reply"
        >
          {generatedReply || "Your generated reply will appear here."}
        </Box>
      </Paper>
    </Box>
  );
}
