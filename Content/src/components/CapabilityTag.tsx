import React from 'react';
type CapabilityType = 'read-aloud' | 'summarize' | 'rephrase';
interface CapabilityTagProps {
  type: CapabilityType;
  className?: string;
}
export function CapabilityTag({ type, className = '' }: CapabilityTagProps) {
  return null;
}