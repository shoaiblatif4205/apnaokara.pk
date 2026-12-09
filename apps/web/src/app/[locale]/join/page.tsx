import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { AppLocale } from '@/i18n/routing';
import { getSetting } from '@/lib/settings';
import { JoinRedirect } from '@/components/pages/JoinRedirect';

// /ur/join: opens the WhatsApp group straight away (for ads and QR posters).
// The page loads first so the Meta Pixel and Tag Manager can count the visit,
// then it moves the visitor to the group invite link.
export const dynamic = 'force-dynamic';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const params = await props.params;
  const t = await getTranslations({ locale: params.locale, namespace: 'pages' });
  return { title: t('joinWhatsapp'), robots: { index: false, follow: false } };
}

export default async function JoinPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = params.locale as AppLocale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'pages' });
  const social = await getSetting<Record<string, string | null>>('public.social');
  const group = social?.whatsapp_group && /^https:\/\/chat\.whatsapp\.com\//.test(social.whatsapp_group) ? social.whatsapp_group : null;
  const channel = social?.whatsapp_channel && /^https:\/\/(www\.)?whatsapp\.com\/channel\//.test(social.whatsapp_channel) ? social.whatsapp_channel : null;
  const target = group ?? channel;

  return (
    <section className="container-site max-w-md py-12 text-center">
      {target ? (
        <JoinRedirect
          href={target}
          opening={t('joinOpening')}
          tap={t('joinTap')}
          button={group ? t('joinWhatsapp') : t('followWhatsapp')}
        />
      ) : (
        <p className="text-ink-muted">{t('linksSoon')}</p>
      )}
    </section>
  );
}
