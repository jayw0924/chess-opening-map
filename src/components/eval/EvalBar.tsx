import { useCloudEval } from '../../hooks/useCloudEval';
import { evalToWhitePercent, formatEvalScore } from '../../lib/notation';

export function EvalBar() {
  const { data } = useCloudEval();

  const topPv = data?.pvs?.[0];
  const whitePercent = evalToWhitePercent(topPv?.cp, topPv?.mate);
  const label = topPv ? formatEvalScore(topPv) : '';

  return (
    <div className="relative w-6 h-[480px] rounded overflow-hidden bg-[#333] flex-shrink-0">
      <div
        className="absolute bottom-0 left-0 right-0 bg-[#edeed1] transition-all duration-500 ease-out"
        style={{ height: `${whitePercent}%` }}
      />
      {label && (
        <div
          className="absolute left-0 right-0 text-center text-[9px] font-bold leading-none select-none"
          style={{
            top: `${100 - whitePercent}%`,
            transform: 'translateY(-50%)',
            color: whitePercent > 50 ? '#333' : '#edeed1',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
}
