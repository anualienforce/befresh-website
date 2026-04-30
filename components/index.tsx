/**
 * 🎨 DESIGN SYSTEM COMPONENTS
 * All components follow the global design system.
 * Import and use these instead of creating custom styles.
 */

// ============================================
// BUTTON COMPONENT
// ============================================
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export function Button({
  variant = 'primary',
  children,
  onClick,
  className = '',
  disabled = false,
}: ButtonProps) {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  
  return (
    <button
      className={`${baseClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

// ============================================
// CARD COMPONENT
// ============================================
interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
}

// ============================================
// HEADING COMPONENT
// ============================================
interface HeadingProps {
  level: 'hero' | 'h1' | 'h2' | 'h3';
  children: React.ReactNode;
  className?: string;
}

export function Heading({ level, children, className = '' }: HeadingProps) {
  const classes = {
    hero: 'text-hero',
    h1: 'text-h1',
    h2: 'text-h2',
    h3: 'text-h2', // Can adjust later
  };

  const Component = level === 'hero' ? 'h1' : level;

  return (
    <Component className={`${classes[level]} ${className}`}>
      {children}
    </Component>
  );
}

// ============================================
// TEXT COMPONENT
// ============================================
interface TextProps {
  variant?: 'body' | 'small' | 'light';
  children: React.ReactNode;
  className?: string;
}

export function Text({ variant = 'body', children, className = '' }: TextProps) {
  const classes = {
    body: 'text-body',
    small: 'text-small',
    light: 'text-small text-text-light',
  };

  return (
    <p className={`${classes[variant]} ${className}`}>
      {children}
    </p>
  );
}

// ============================================
// CONTAINER COMPONENT
// ============================================
interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`container ${className}`}>
      {children}
    </div>
  );
}

// ============================================
// SECTION COMPONENT
// ============================================
interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function Section({ children, className = '', id }: SectionProps) {
  return (
    <section className={`section ${className}`} id={id}>
      {children}
    </section>
  );
}

/**
 * USAGE EXAMPLES:
 * 
 * import { Button, Card, Heading, Text, Container, Section } from '@/components';
 * 
 * export default function MyPage() {
 *   return (
 *     <Section>
 *       <Container>
 *         <Heading level="h1">My Section</Heading>
 *         <Text>This follows the design system</Text>
 *         
 *         <Card>
 *           <Heading level="h2">Card Title</Heading>
 *           <Text variant="small">Card content</Text>
 *         </Card>
 *         
 *         <Button variant="primary" onClick={() => alert('Clicked!')}>
 *           Click Me
 *         </Button>
 *       </Container>
 *     </Section>
 *   );
 * }
 */
