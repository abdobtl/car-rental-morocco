import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAllUsers, updateUserRole, updateUserStatus } from '../../services/userService';
import type { Profile, UserRole, UserStatus } from '../../types';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ErrorMessage from '../../components/ui/ErrorMessage';
import Badge from '../../components/ui/Badge';

export default function AdminUsersPage() {
  const { t } = useTranslation('admin');
  const queryClient = useQueryClient();

  const { data: users = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['users'],
    queryFn: getAllUsers,
  });

  const roleMutation = useMutation({
    mutationFn: ({ id, role }: { id: string; role: UserRole }) =>
      updateUserRole(id, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: UserStatus }) =>
      updateUserStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  const handleRoleChange = (user: Profile, role: UserRole) => {
    roleMutation.mutate({ id: user.id, role });
  };

  const handleStatusToggle = (user: Profile) => {
    const newStatus: UserStatus = user.status === 'active' ? 'disabled' : 'active';
    statusMutation.mutate({ id: user.id, status: newStatus });
  };

  return (
    <div className="page-content">
      <h1 className="mb-6 text-3xl font-bold text-white">{t('users.title')}</h1>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <LoadingSpinner size="lg" />
        </div>
      ) : isError ? (
        <div className="mx-auto max-w-md py-16">
          <ErrorMessage message="Failed to load users." onRetry={() => refetch()} />
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl glass-panel border border-[var(--glass-border)]">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[var(--glass-border)]">
              <thead className="bg-[rgba(255,255,255,0.03)]">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t('users.table.name')}
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t('users.table.role')}
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t('users.table.status')}
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t('users.table.createdAt')}
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {t('users.table.actions')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--glass-border)]">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-[rgba(255,255,255,0.03)] transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-medium text-white">{user.name}</div>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={user.role}
                        onChange={(e) =>
                          handleRoleChange(user, e.target.value as UserRole)
                        }
                        className="rounded-lg border border-[var(--glass-border)] bg-[rgba(255,255,255,0.05)] px-2 py-1 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
                        aria-label={`Role for ${user.name}`}
                      >
                        <option value="user">{t('users.role.user')}</option>
                        <option value="admin">{t('users.role.admin')}</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <Badge status={user.status} />
                    </td>
                    <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <button
                          onClick={() => handleStatusToggle(user)}
                          className={[
                            'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1',
                            user.status === 'active'
                              ? 'bg-[rgba(239,68,68,0.2)] text-red-400 hover:bg-[rgba(239,68,68,0.3)] focus:ring-red-400'
                              : 'bg-[rgba(34,197,94,0.2)] text-green-400 hover:bg-[rgba(34,197,94,0.3)] focus:ring-green-400',
                          ].join(' ')}
                          aria-label={
                            user.status === 'active'
                              ? `Disable ${user.name}`
                              : `Enable ${user.name}`
                          }
                        >
                          {user.status === 'active'
                            ? t('users.status.disabled')
                            : t('users.status.active')}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center text-sm text-[var(--text-muted)]">
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
