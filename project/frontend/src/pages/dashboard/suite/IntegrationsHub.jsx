import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../../hooks/useAuth';
import { getIntegrations, updatePrivacy, deleteAccount } from '../../../services/integrationsService';
import Card from '../../../components/ui/Card';
import Skeleton from '../../../components/ui/Skeleton';
import {
  OAuthCredentialsManager, LeetCodeScraperConfig, DataPrivacyToggles, AccountDeletionButton,
} from '../../../components/dashboard/suite/integrationsWidgets';

export default function IntegrationsHub() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [confirming, setConfirming] = useState(false);

  const { data, isLoading } = useQuery({ queryKey: ['integrations'], queryFn: getIntegrations, retry: false });

  async function handlePrivacyChange(key, value) {
    await updatePrivacy({ [key]: value });
    qc.invalidateQueries({ queryKey: ['integrations'] });
  }

  async function handleDelete() {
    try {
      await deleteAccount();
      toast.success('Account deleted');
      logout?.();
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete account');
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Integrations &amp; Privacy</h1>
        <p className="text-muted text-sm mt-1">Connection status, data privacy, and account controls.</p>
      </div>

      {isLoading && <Skeleton className="h-64" />}

      {data && (
        <>
          <Card hover={false} className="p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Connected accounts</p>
            <OAuthCredentialsManager connections={data.connections} />
          </Card>

          <Card hover={false} className="p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">LeetCode sync</p>
            <LeetCodeScraperConfig username={user?.leetcodeUsername} />
          </Card>

          <Card hover={false} className="p-6">
            <p className="text-xs font-mono uppercase tracking-wider text-muted mb-4">Data privacy</p>
            <DataPrivacyToggles privacy={data.privacy} onChange={handlePrivacyChange} />
          </Card>

          <AccountDeletionButton onDelete={handleDelete} confirming={confirming} setConfirming={setConfirming} />
        </>
      )}
    </div>
  );
}
