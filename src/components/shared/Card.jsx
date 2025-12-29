// src/components/shared/Card.jsx

import React from 'react';

/**
 * Reusable Card Component
 * A flexible container component for content organization
 */
export const Card = ({
  children,
  variant = 'default',
  padding = 'md',
  hover = false,
  clickable = false,
  onClick,
  className = '',
  header,
  footer,
  title,
  subtitle,
  headerAction,
  badge,
  noBorder = false,
  noShadow = false,
  gradient = false,
  ...props
}) => {
  const baseClasses = 'bg-white rounded-lg transition-all';
  
  const variantClasses = {
    default: 'border border-gray-200',
    outlined: 'border-2 border-gray-300',
    elevated: 'shadow-md border border-gray-100',
    flat: 'border-0',
    primary: 'border-2 border-blue-200 bg-blue-50',
    success: 'border-2 border-green-200 bg-green-50',
    warning: 'border-2 border-yellow-200 bg-yellow-50',
    danger: 'border-2 border-red-200 bg-red-50',
    info: 'border-2 border-purple-200 bg-purple-50'
  };
  
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
    xl: 'p-8'
  };
  
  const hoverClasses = hover 
    ? 'hover:shadow-lg hover:border-blue-300 hover:-translate-y-0.5' 
    : '';
  
  const clickableClasses = clickable || onClick 
    ? 'cursor-pointer active:scale-[0.99]' 
    : '';
  
  const shadowClasses = noShadow ? '' : 'shadow-sm';
  const borderClasses = noBorder ? 'border-0' : variantClasses[variant];
  
  const gradientClasses = gradient 
    ? 'bg-gradient-to-br from-white to-gray-50' 
    : '';
  
  const classes = `
    ${baseClasses}
    ${borderClasses}
    ${shadowClasses}
    ${hoverClasses}
    ${clickableClasses}
    ${gradientClasses}
    ${className}
  `.trim();

  const handleClick = (e) => {
    if (onClick && (clickable || onClick)) {
      onClick(e);
    }
  };

  // Render card header if title or header prop exists
  const renderHeader = () => {
    if (!title && !header && !badge) return null;

    if (header) {
      return (
        <div className={`border-b border-gray-200 ${paddingClasses[padding]}`}>
          {header}
        </div>
      );
    }

    if (title) {
      return (
        <div className={`border-b border-gray-200 ${paddingClasses[padding]} flex items-start justify-between gap-4`}>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <h3 className="font-bold text-gray-900 text-lg">
                {title}
              </h3>
              {badge && (
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                  {badge}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
            )}
          </div>
          {headerAction && (
            <div className="flex-shrink-0">
              {headerAction}
            </div>
          )}
        </div>
      );
    }
  };

  // Render card footer if footer prop exists
  const renderFooter = () => {
    if (!footer) return null;

    return (
      <div className={`border-t border-gray-200 ${paddingClasses[padding]} bg-gray-50`}>
        {footer}
      </div>
    );
  };

  return (
    <div
      className={classes}
      onClick={handleClick}
      role={clickable || onClick ? 'button' : undefined}
      tabIndex={clickable || onClick ? 0 : undefined}
      onKeyPress={(e) => {
        if ((clickable || onClick) && (e.key === 'Enter' || e.key === ' ')) {
          handleClick(e);
        }
      }}
      {...props}
    >
      {renderHeader()}
      <div className={header || title ? paddingClasses[padding] : ''}>
        {children}
      </div>
      {renderFooter()}
    </div>
  );
};

/**
 * Card Section Component
 * Used to create sections within a card
 */
export const CardSection = ({
  children,
  title,
  subtitle,
  action,
  padding = 'md',
  className = '',
  border = true
}) => {
  const paddingClasses = {
    none: 'p-0',
    sm: 'py-3',
    md: 'py-4',
    lg: 'py-6'
  };

  const borderClass = border ? 'border-b border-gray-200 last:border-b-0' : '';

  return (
    <div className={`${paddingClasses[padding]} ${borderClass} ${className}`}>
      {(title || action) && (
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            {title && (
              <h4 className="font-semibold text-gray-900 text-sm">
                {title}
              </h4>
            )}
            {subtitle && (
              <p className="text-xs text-gray-600 mt-1">{subtitle}</p>
            )}
          </div>
          {action && (
            <div className="flex-shrink-0 ml-4">
              {action}
            </div>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

/**
 * Card Grid Component
 * Responsive grid layout for cards
 */
export const CardGrid = ({
  children,
  cols = 3,
  gap = 'md',
  className = ''
}) => {
  const colClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    auto: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  };

  const gapClasses = {
    sm: 'gap-3',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8'
  };

  return (
    <div className={`grid ${colClasses[cols]} ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  );
};

/**
 * Stat Card Component
 * Displays statistical information with icon, value, and change indicator
 */
export const StatCard = ({
  label,
  value,
  change,
  trend,
  icon: Icon,
  className = ''
}) => {
  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600';
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '';

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {Icon && <Icon className="w-8 h-8 text-blue-600 mr-4" />}
          <div>
            <p className="text-sm font-medium text-gray-600">{label}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {change && (
              <p className={`text-sm font-medium ${trendColor}`}>
                {trendIcon} {change}
              </p>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

/**
 * Demo Component - Remove this in production
 */
export const CardDemo = () => {
  return (
    <div className="p-8 bg-gray-100 space-y-8">
      <h1 className="text-3xl font-bold mb-6">Card Component Examples</h1>

      {/* Basic Cards */}
      <div>
        <h2 className="text-xl font-bold mb-4">Basic Cards</h2>
        <CardGrid cols={3}>
          <Card>
            <h3 className="font-semibold mb-2">Default Card</h3>
            <p className="text-sm text-gray-600">
              This is a basic card with default styling
            </p>
          </Card>

          <Card variant="elevated" hover>
            <h3 className="font-semibold mb-2">Elevated Card</h3>
            <p className="text-sm text-gray-600">
              This card has shadow and hover effect
            </p>
          </Card>

          <Card variant="outlined" clickable onClick={() => alert('Clicked!')}>
            <h3 className="font-semibold mb-2">Clickable Card</h3>
            <p className="text-sm text-gray-600">
              Click me! I'm interactive
            </p>
          </Card>
        </CardGrid>
      </div>

      {/* Cards with Headers */}
      <div>
        <h2 className="text-xl font-bold mb-4">Cards with Headers</h2>
        <CardGrid cols={2}>
          <Card
            title="Profile Information"
            subtitle="Manage your account details"
            badge="New"
            headerAction={
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                Edit
              </button>
            }
          >
            <div className="space-y-3">
              <div>
                <div className="text-sm text-gray-600">Email</div>
                <div className="font-medium">user@example.com</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Role</div>
                <div className="font-medium">Student</div>
              </div>
            </div>
          </Card>

          <Card
            title="Statistics"
            footer={
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View Full Report →
              </button>
            }
          >
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Careers Matched</span>
                <span className="font-bold">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Courses Saved</span>
                <span className="font-bold">8</span>
              </div>
            </div>
          </Card>
        </CardGrid>
      </div>

      {/* Variant Cards */}
      <div>
        <h2 className="text-xl font-bold mb-4">Card Variants</h2>
        <CardGrid cols={4}>
          <Card variant="primary" padding="sm">
            <h4 className="font-semibold text-blue-900 mb-1">Primary</h4>
            <p className="text-xs text-blue-700">Blue themed card</p>
          </Card>

          <Card variant="success" padding="sm">
            <h4 className="font-semibold text-green-900 mb-1">Success</h4>
            <p className="text-xs text-green-700">Green themed card</p>
          </Card>

          <Card variant="warning" padding="sm">
            <h4 className="font-semibold text-yellow-900 mb-1">Warning</h4>
            <p className="text-xs text-yellow-700">Yellow themed card</p>
          </Card>

          <Card variant="danger" padding="sm">
            <h4 className="font-semibold text-red-900 mb-1">Danger</h4>
            <p className="text-xs text-red-700">Red themed card</p>
          </Card>
        </CardGrid>
      </div>

      {/* Card with Sections */}
      <div>
        <h2 className="text-xl font-bold mb-4">Card with Sections</h2>
        <Card title="Career Details" padding="none">
          <CardSection title="Basic Information" padding="md">
            <p className="text-sm text-gray-600">
              Software Engineer - Full Stack Development
            </p>
          </CardSection>
          
          <CardSection title="Skills Required" padding="md">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                JavaScript
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                React
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                Node.js
              </span>
            </div>
          </CardSection>
          
          <CardSection title="Salary Range" padding="md" border={false}>
            <p className="text-lg font-bold text-gray-900">
              $80,000 - $150,000
            </p>
          </CardSection>
        </Card>
      </div>

      {/* Special Cards */}
      <div>
        <h2 className="text-xl font-bold mb-4">Special Effects</h2>
        <CardGrid cols={2}>
          <Card gradient hover padding="lg">
            <h3 className="font-semibold mb-2">Gradient Background</h3>
            <p className="text-sm text-gray-600">
              Card with subtle gradient effect
            </p>
          </Card>

          <Card noShadow noBorder padding="lg" className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
            <h3 className="font-semibold mb-2">Custom Styled</h3>
            <p className="text-sm opacity-90">
              Fully customizable with className prop
            </p>
          </Card>
        </CardGrid>
      </div>
    </div>
  );
};

export default Card;