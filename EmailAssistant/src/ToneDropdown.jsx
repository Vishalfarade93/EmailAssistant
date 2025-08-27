import React, { useState } from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import PaletteIcon from "@mui/icons-material/Palette";

// Tones array with colors
const tones = [
  { value: "polite", label: "Polite", color: "#2E7D32" },          // dark green
  { value: "formal", label: "Formal", color: "#1B5E20" },          // darker green
  { value: "informal", label: "Informal", color: "#388E3C" },      // slightly lighter green
  { value: "neutral", label: "Neutral", color: "#4CAF50" },        // deep green
  { value: "sarcastic", label: "Sarcastic", color: "#1565C0" },    // dark blue
  { value: "concise", label: "Concise", color: "#1976D2" },        // dark blue
  { value: "persuasive", label: "Persuasive", color: "#0D47A1" },  // darkest blue
  { value: "apologetic", label: "Apologetic", color: "#1565C0" },  // dark blue
  { value: "assertive", label: "Assertive", color: "#0D47A1" },    // darkest blue
  { value: "appreciative", label: "Appreciative", color: "#1976D2" }, // dark blue
  { value: "declining", label: "Declining/Refusal", color: "#B71C1C" }, // dark red
  { value: "firm_decline", label: "Firm Decline", color: "#D32F2F" },   // vivid dark red
  { value: "regretful", label: "Regretful Decline", color: "#C62828" }, // muted dark red
  { value: "direct_no", label: "Direct No", color: "#B71C1C" }         // deep dark red
];

export default function ToneSelectDropdown() {
  const [tone, setTone] = useState(tones[0].value);

  return (
    <FormControl fullWidth>
      <InputLabel id="tone-select-label">
        <PaletteIcon fontSize="small" sx={{ mr: 1 }} />
        Tone
      </InputLabel>
      <Select
        labelId="tone-select-label"
        value={tone}
        label="Tone"
        onChange={(e) => setTone(e.target.value)}
        MenuProps={{
          PaperProps: {
            sx: { maxHeight: 400 }
          }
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
              "&:hover": { bgcolor: color, opacity: 0.8 }
            }}
          >
            {label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
