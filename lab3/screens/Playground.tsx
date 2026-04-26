import React from 'react';
import styled from 'styled-components/native';
import { Directions, Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring, withSequence } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useGameStore } from '../contexts/gameStore';

const ScreenWrapper = styled.SafeAreaView`
  flex: 1;
  background-color: ${props => props.theme.mainBg};
`;

const TopBoard = styled.View`
  margin-top: 40px;
  flex-direction: row;
  justify-content: center;
  align-items: flex-end;
`;

const PointsDisplay = styled.Text`
  font-size: 64px;
  font-weight: 900;
  color: ${props => props.theme.primaryAccent};
`;

const PointsLabel = styled.Text`
  font-size: 16px;
  color: ${props => props.theme.textMuted};
  margin-bottom: 12px;
  margin-left: 8px;
  font-weight: bold;
`;

const InteractionArea = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

const InteractiveOrb = styled(Animated.View)`
  width: 160px;
  height: 160px;
  border-radius: 80px;
  background-color: ${props => props.theme.surface};
  border-width: 4px;
  border-color: ${props => props.theme.primaryAccent};
  justify-content: center;
  align-items: center;
  shadow-color: ${props => props.theme.primaryAccent};
  shadow-offset: 0px 0px;
  shadow-opacity: 0.8;
  shadow-radius: 20px;
  elevation: 10;
`;

const ActionLog = styled.View`
  position: absolute;
  bottom: 40px;
  left: 20px;
  right: 20px;
  flex-direction: row;
  justify-content: space-around;
  background-color: ${props => props.theme.surface};
  padding: 15px;
  border-radius: 25px;
`;

const MiniHint = styled.View`
  align-items: center;
`;

const HintText = styled.Text`
  color: ${props => props.theme.textMain};
  font-size: 11px;
  margin-top: 4px;
  font-weight: 600;
`;

export default function Playground() {
  const { totalScore, increaseScore, registerTap, unlockAchievement } = useGameStore();
  
  const posX = useSharedValue(0);
  const posY = useSharedValue(0);
  const orbScale = useSharedValue(1);

  const onSingleClick = Gesture.Tap().onEnd(() => {
    runOnJS(registerTap)(false);
    runOnJS(increaseScore)(1);
  });

  const onDoubleClick = Gesture.Tap().numberOfTaps(2).onEnd(() => {
    runOnJS(registerTap)(true);
    runOnJS(increaseScore)(5);
  });

  const onHold = Gesture.LongPress().minDuration(2500).onStart(() => {
    runOnJS(increaseScore)(10);
    runOnJS(unlockAchievement)('hasLongPressed');
    orbScale.value = withSequence(withSpring(1.2), withSpring(1));
  });

  const onDrag = Gesture.Pan().onUpdate((e) => {
    posX.value = e.translationX;
    posY.value = e.translationY;
  }).onEnd(() => {
    posX.value = withSpring(0);
    posY.value = withSpring(0);
    runOnJS(unlockAchievement)('hasDragged'); 
  });

  const onFlingRight = Gesture.Fling().direction(Directions.RIGHT).onEnd(() => {
    runOnJS(unlockAchievement)('swipeRightDone');
    runOnJS(increaseScore)(10);
  });

  const onFlingLeft = Gesture.Fling().direction(Directions.LEFT).onEnd(() => {
    runOnJS(unlockAchievement)('swipeLeftDone');
    runOnJS(increaseScore)(10);
  });

  // НОВИЙ ЖЕСТ (Замість rotate)
  const onFlingUp = Gesture.Fling().direction(Directions.UP).onEnd(() => {
    runOnJS(unlockAchievement)('swipeUpDone');
    runOnJS(increaseScore)(15);
  });

  const onPinch = Gesture.Pinch().onUpdate((e) => {
    orbScale.value = e.scale;
  }).onEnd(() => {
    orbScale.value = withSpring(1);
    runOnJS(unlockAchievement)('hasZoomed');
  });

  const composedGestures = Gesture.Simultaneous(
    Gesture.Exclusive(onDoubleClick, onSingleClick, onHold), 
    onDrag, onFlingRight, onFlingLeft, onFlingUp, onPinch
  );

  const animatedStyles = useAnimatedStyle(() => ({
    transform: [
      { translateX: posX.value }, 
      { translateY: posY.value },
      { scale: orbScale.value }
    ],
  }));

  return (
    <ScreenWrapper>
      <TopBoard>
        <PointsDisplay>{totalScore}</PointsDisplay>
        <PointsLabel>XP</PointsLabel>
      </TopBoard>

      <InteractionArea>
        <GestureDetector gesture={composedGestures}>
          <InteractiveOrb style={animatedStyles}>
            <Ionicons name="power" size={60} color="#fff" />
          </InteractiveOrb>
        </GestureDetector>
      </InteractionArea>

      <ActionLog>
        <MiniHint><Ionicons name="hand-left-outline" size={24} color="#888" /><HintText>Drag</HintText></MiniHint>
        <MiniHint><Ionicons name="scan-outline" size={24} color="#888" /><HintText>Zoom</HintText></MiniHint>
        <MiniHint><Ionicons name="chevron-up-outline" size={24} color="#888" /><HintText>Swipe Up</HintText></MiniHint>
      </ActionLog>
    </ScreenWrapper>
  );
}