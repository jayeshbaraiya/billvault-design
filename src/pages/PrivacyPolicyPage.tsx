import React from 'react';
import { LegalPageTemplate } from '../components/LegalPageTemplate';
import { PRIVACY_POLICY_CONTENT } from '../data/billvaultData';

interface PrivacyPolicyPageProps {
  onNavigateHome: (hash?: string) => void;
  onOpenContact?: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onNavigateHome,
  onOpenContact,
}) => {
  return (
    <LegalPageTemplate
      document={PRIVACY_POLICY_CONTENT}
      onNavigateHome={onNavigateHome}
      onOpenContact={onOpenContact}
    />
  );
};
