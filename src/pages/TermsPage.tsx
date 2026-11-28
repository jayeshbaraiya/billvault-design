import React from 'react';
import { LegalPageTemplate } from '../components/LegalPageTemplate';
import { TERMS_CONTENT } from '../data/billvaultData';

interface TermsPageProps {
  onNavigateHome: (hash?: string) => void;
  onOpenContact?: () => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({
  onNavigateHome,
  onOpenContact,
}) => {
  return (
    <LegalPageTemplate
      document={TERMS_CONTENT}
      onNavigateHome={onNavigateHome}
      onOpenContact={onOpenContact}
    />
  );
};
