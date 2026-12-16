import * as React from 'react';

import { Button, Dialog, Input, Label, useToast } from '@/components/ui';
import { useSetTankLowLine } from '@/hooks/api/useTankHisaab';
import { ApiError } from '@/lib/api';
import { TANK_LOW_LINE_MAX_L, TANK_LOW_LINE_MIN_L, type TankHisaabTankView } from '@dk/shared';

/** Give one tank its own low line. Mount it with the tank's number as its key. */
export function LowLineDialog({
  dealerId,
  tank,
  onClose,
}: {
  dealerId: string;
  tank: TankHisaabTankView;
  onClose: () => void;
}) {
  const toast = useToast();
  const save = useSetTankLowLine(dealerId);
  const [text, setText] = React.useState(String(tank.suggestedLineL ?? tank.lowLineL));
  const litres = Number(text);
  const valid = Number.isInteger(litres) && litres >= TANK_LOW_LINE_MIN_L && litres <= TANK_LOW_LINE_MAX_L;
  const caught = valid ? tank.bottoms.filter((b) => b <= litres).length : 0;
  const inputId = React.useId();

  const submit = (): void => {
    if (!valid) return;
    save.mutate(
      { tankNo: tank.tankNo, litres },
      {
        onSuccess: () => {
          toast.success(`Tank ${tank.tankNo} now uses ${litres.toLocaleString('en-IN')} L. Its results were worked out again.`);
          onClose();
        },
        onError: (err) => toast.error(err instanceof ApiError ? err.message : 'Could not save the low line'),
      },
    );
  };

  return (
    <Dialog
      open
      onClose={onClose}
      size="sm"
      title={`Low line for tank ${tank.tankNo}`}
      description="The tank is at its low point when it has this much fuel or less. The lower the line, the more exact the result."
      footerBelow="row"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit} loading={save.isPending} disabled={!valid}>
            Save
          </Button>
        </>
      }
    >
      <form
        className="grid gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <Label htmlFor={inputId}>Litres</Label>
        <Input
          id={inputId}
          inputMode="numeric"
          value={text}
          invalid={!valid}
          onChange={(e) => setText(e.target.value.replace(/\D/g, ''))}
        />
        <p className="text-xs text-text-muted">
          {!valid
            ? `Between ${TANK_LOW_LINE_MIN_L.toLocaleString('en-IN')} and ${TANK_LOW_LINE_MAX_L.toLocaleString('en-IN')} litres.`
            : tank.bottoms.length > 0
              ? `Of its last ${tank.bottoms.length} refills, ${caught} started at or under this line.`
              : 'No refill has been seen yet to judge this by.'}
        </p>
      </form>
    </Dialog>
  );
}
