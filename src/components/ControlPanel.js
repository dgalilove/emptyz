/**
 * Menu: state, error, Simulate car connection, Back to Idle.
 * Uses SaaS for all global elements.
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
          <Hint>Long-press the map to place the blue dot (you); then long-press again to move it.</Hint>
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
