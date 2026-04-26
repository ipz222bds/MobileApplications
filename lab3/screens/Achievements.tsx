import React from 'react';
import styled from 'styled-components/native';
import { Ionicons } from '@expo/vector-icons';
import { useGameStore } from '../contexts/gameStore';

const Container = styled.ScrollView`
  flex: 1;
  background-color: ${props => props.theme.mainBg};
`;

const HeaderBlock = styled.View`
  padding: 30px 20px;
`;

const Headline = styled.Text`
  font-size: 28px;
  font-weight: 800;
  color: ${props => props.theme.textMain};
`;

const Grid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  padding: 10px;
  justify-content: space-between;
`;

const Badge = styled.View<{ completed: boolean }>`
  width: 48%;
  background-color: ${props => props.theme.surface};
  padding: 15px;
  border-radius: 16px;
  margin-bottom: 15px;
  align-items: center;
  border-width: 2px;
  border-color: ${props => props.completed ? props.theme.success : 'transparent'};
`;

const BadgeIcon = styled.View<{ completed: boolean }>`
  width: 50px;
  height: 50px;
  border-radius: 25px;
  background-color: ${props => props.completed ? props.theme.success + '20' : props.theme.mainBg};
  justify-content: center;
  align-items: center;
  margin-bottom: 10px;
`;

const BadgeTitle = styled.Text`
  font-size: 13px;
  font-weight: bold;
  text-align: center;
  color: ${props => props.theme.textMain};
`;

const BadgeStatus = styled.Text<{ completed: boolean }>`
  font-size: 11px;
  margin-top: 5px;
  font-weight: 700;
  color: ${props => props.completed ? props.theme.success : props.theme.textMuted};
`;

export default function Achievements() {
  const gs = useGameStore();

  const missions = [
    { title: '10 Простих Тапів', stat: `${Math.min(gs.tapCount, 10)}/10`, done: gs.tapCount >= 10, icon: 'disc-outline' },
    { title: '5 Подвійних Тапів', stat: `${Math.min(gs.doubleTapCount, 5)}/5`, done: gs.doubleTapCount >= 5, icon: 'layers-outline' },
    { title: 'Довге натискання', stat: gs.hasLongPressed ? '1/1' : '0/1', done: gs.hasLongPressed, icon: 'radio-button-on' },
    { title: 'Змістити Ядро', stat: gs.hasDragged ? '1/1' : '0/1', done: gs.hasDragged, icon: 'move' },
    { title: 'Свайп Праворуч', stat: gs.swipeRightDone ? '1/1' : '0/1', done: gs.swipeRightDone, icon: 'chevron-forward' },
    { title: 'Свайп Ліворуч', stat: gs.swipeLeftDone ? '1/1' : '0/1', done: gs.swipeLeftDone, icon: 'chevron-back' },
    { title: 'Зум обома пальцями', stat: gs.hasZoomed ? '1/1' : '0/1', done: gs.hasZoomed, icon: 'expand' },
    { title: 'Набрати 100 XP', stat: `${Math.min(gs.totalScore, 100)}/100`, done: gs.totalScore >= 100, icon: 'star' },
    { title: 'Свайп ВГОРУ (Нове)', stat: gs.swipeUpDone ? '1/1' : '0/1', done: gs.swipeUpDone, icon: 'chevron-up' },
  ];

  return (
    <Container>
      <HeaderBlock>
        <Headline>Ваші Досягнення</Headline>
      </HeaderBlock>

      <Grid>
        {missions.map((m, idx) => (
          <Badge key={idx} completed={m.done}>
            <BadgeIcon completed={m.done}>
              <Ionicons name={m.icon as any} size={24} color={m.done ? '#10B981' : '#64748B'} />
            </BadgeIcon>
            <BadgeTitle>{m.title}</BadgeTitle>
            <BadgeStatus completed={m.done}>{m.done ? 'ВИКОНАНО' : m.stat}</BadgeStatus>
          </Badge>
        ))}
      </Grid>
    </Container>
  );
}