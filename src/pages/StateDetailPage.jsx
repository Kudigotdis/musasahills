import { useParams } from 'react-router-dom';
import { resolveState } from '../components/states/index';

export default function StateDetailPage() {
  const { stateId } = useParams();
  const { Component, props } = resolveState(stateId);
  return <Component {...props} />;
}
