import React from 'react';
import * as Icons from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = '', size = 20 }: LucideIconProps) {
  // Safe lookup with robust fallback
  const IconComponent = (Icons as any)[name];
  
  if (!IconComponent) {
    // Return a default icon like Sparkles if the requested icon is not found
    const DefaultIcon = Icons.Sparkles;
    return <DefaultIcon className={className} size={size} id={`fallback-icon-${name}`} />;
  }

  return <IconComponent className={className} size={size} id={`icon-${name}`} />;
}
