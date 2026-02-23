/**
 * PURPOSE: Menu UI – state display, hints, RamatGan log, Simulate / Back to Idle buttons.
 *
 * STEPS:
 * 1. Show displayState (Idle | Parking | Moving | Parking open) with variant styling.
 * 2. When connected – Show hint and last RamatGan accuracy + timestamp.
 * 3. Show error card if present.
 * 4. Simulate car connection – Primary button.
 * 5. Back to Idle – Secondary button (only when not idle).
 */

import React from 'react';
import {
  ScrollContainer,
  MenuLabel,
  Title,
  Card,
  Label,
  StateText,
  Hint,
  ErrorText,
  PrimaryButton,
  SecondaryButton,
} from '../SaaS';

export const ControlPanel = React.memo(function ControlPanel({
  displayState,
  error,
  lastRamatGanLog,
  isIdle,
  isSimulatedMode,
  onSimulate,
  onReset,
}) {
  const stateVariant =
    displayState === 'Moving' ? 'moving' : displayState === 'Parking open' ? 'success' : 'default';

  return (
    <ScrollContainer>
      <MenuLabel>Menu</MenuLabel>
      <Title>Parking Detection PoC</Title>

      <Card>
        <Label>State</Label>
        <StateText value={displayState} variant={stateVariant} />
        {isSimulatedMode && (
          <Hint>Walk away from the spot; the blue dot shows your live position.</Hint>
        )}
        {isSimulatedMode && lastRamatGanLog && (
          <Hint>
            RamatGan: {lastRamatGanLog.accuracyMeters != null ? `${Math.round(lastRamatGanLog.accuracyMeters)}m` : '—'} @ {new Date(lastRamatGanLog.timestamp).toLocaleTimeString()}
          </Hint>
        )}
      </Card>

      {error ? (
        <Card error>
          <ErrorText>{error}</ErrorText>
        </Card>
      ) : null}

      <PrimaryButton onPress={onSimulate} title="Simulate car connection" />

      {!isIdle && <SecondaryButton onPress={onReset} title="Back to Idle" />}
    </ScrollContainer>
  );
});
