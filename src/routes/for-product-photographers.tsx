import { createFileRoute } from '@tanstack/react-router';

import { intentRoute } from '@/features/intent/page';

export const Route = createFileRoute('/for-product-photographers')(intentRoute('for-product-photographers'));
