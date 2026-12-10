import { useT, type K } from '../i18n';
import type { Stage } from '../types';
import StageBoard from '../components/StageBoard';
import { PageHeader } from '../components/ui';

export default function StagePage({ stage }: { stage: Exclude<Stage, 'cutting'> }) {
  const t = useT();
  return (
    <>
      <PageHeader help={stage} title={t(('m_' + stage) as K)} sub={t(('sub_' + stage) as K)} />
      <StageBoard stage={stage} />
    </>
  );
}
