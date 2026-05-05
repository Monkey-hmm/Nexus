import * as Icons from 'lucide-react';
import React from 'react';

type IconComponent = React.ComponentType<{ className?: string; size?: number }>;

export function getIcon(name: string): IconComponent {
  const iconName = name as keyof typeof Icons;
  const Icon = Icons[iconName] as IconComponent | undefined;
  if (!Icon) {
    return Icons.Circle;
  }
  return Icon;
}

export function DynamicIcon({ name, className, size = 20 }: { name: string; className?: string; size?: number }) {
  const Icon = getIcon(name);
  return <Icon className={className} size={size} />;
}
