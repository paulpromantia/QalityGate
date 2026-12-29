/**
 * @format
 */

import { Button } from 'react-native';
import React from 'react';
import Test1 from '../Test1';
import renderer from 'react-test-renderer';

describe('Test1 accessibility', () => {
  it('labels each counter button with its action', () => {
    const buttons = renderer.create(<Test1 />).root.findAllByType(Button);
    const labels = buttons.map(b => [b.props.title, b.props.accessibilityLabel]);

    expect(labels).toEqual([
      ['+', 'increment'],
      ['-', 'decrement'],
    ]);
  });
});
