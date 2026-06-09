/**
 * Shared base interfaces for all provider preset configurations.
 *
 * Every app-specific preset (Claude, Codex, Gemini, Hermes, OpenClaw, OpenCode,
 * Claude Desktop) shares a common set of metadata fields. This module defines
 * those shared types so they can be extended rather than redefined.
 */
import type { ProviderCategory } from "../types";

/**
 * Visual theme configuration shared by all provider presets.
 */
export interface PresetTheme {
  /** Icon type hint for the preset card */
  icon?: "claude" | "codex" | "gemini" | "generic";
  /** Background color (selected state), supports hex color */
  backgroundColor?: string;
  /** Text color (selected state), supports hex color */
  textColor?: string;
}

/**
 * Template variable configuration for dynamic value replacement in presets.
 */
export interface TemplateValueConfig {
  label: string;
  placeholder: string;
  defaultValue?: string;
  editorValue: string;
}

/**
 * Base fields shared across ALL provider preset interfaces.
 *
 * App-specific preset interfaces should extend this to add their own fields
 * (e.g. `settingsConfig`, `auth`, `config`, etc.)
 */
export interface BaseProviderPreset {
  name: string;
  nameKey?: string;
  websiteUrl: string;
  apiKeyUrl?: string;
  isOfficial?: boolean;
  isPartner?: boolean;
  partnerPromotionKey?: string;
  category?: ProviderCategory;
  templateValues?: Record<string, TemplateValueConfig>;
  theme?: PresetTheme;
  icon?: string;
  iconColor?: string;
  isCustomTemplate?: boolean;
}
