import React from "react";
import {
  siReact, siTypescript, siNextdotjs, siRedux, siTailwindcss, siMui, siSass, siJavascript,
  siPython, siDjango, siFastapi, siFlask, siCelery, siGraphql, siNodedotjs, siNestjs,
  siJest, siTestinglibrary, siPytest,
  siPostgresql, siMysql, siRedis, siDocker, siKubernetes, siGithub,
  siClaude, siGithubcopilot, siOpenai,
} from "simple-icons";

const icons = {
  siReact, siTypescript, siNextdotjs, siRedux, siTailwindcss, siMui, siSass, siJavascript,
  siPython, siDjango, siFastapi, siFlask, siCelery, siGraphql, siNodedotjs, siNestjs,
  siJest, siTestinglibrary, siPytest,
  siPostgresql, siMysql, siRedis, siDocker, siKubernetes, siGithub,
  siClaude, siGithubcopilot, siOpenai,
};

// Very dark brand colours disappear in dark tiles, so those use the ink colour instead.
const isDark = (hex) => {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
};

const ToolIcon = ({ name, label }) => {
  const icon = name && icons[name];
  if (!icon) {
    return (
      <span className="tool__mono" aria-hidden="true">
        {label.replace(/[^A-Za-z]/g, "").slice(0, 2)}
      </span>
    );
  }
  return (
    <svg
      className="tool__svg"
      viewBox="0 0 24 24"
      width="28"
      height="28"
      aria-hidden="true"
      style={{ color: isDark(icon.hex) ? "var(--ink)" : `#${icon.hex}` }}
    >
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
};

export default ToolIcon;
