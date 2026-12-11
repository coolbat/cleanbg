import { createFileRoute } from '@tanstack/react-router';

import { intentRoute } from '@/features/intent/page';

export const Route = createFileRoute('/remove-bg-alternative')(intentRoute('remove-bg-alternative'));
