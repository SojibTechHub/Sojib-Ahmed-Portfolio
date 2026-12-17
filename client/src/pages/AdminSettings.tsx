import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { Plus, Trash2, Upload } from 'lucide-react';
import { getAdminProfile, updateAdminProfile, changePassword, uploadImage } from '../api/adminApi';
import { DEFAULT_PROFILE } from '../hooks/useProfile';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input, TextArea } from '../components/ui/Input';
import { Skeleton } from '../components/ui/Skeleton';
import { SEO } from '../components/common/SEO';
import { Profile } from '../types';

type TabKey = 'profile' | 'links' | 'about' | 'visibility' | 'security';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'profile', label: 'Hero & Profile' },
  { key: 'links', label: 'Resume & Socials' },
  { key: 'about', label: 'About, Stats & Milestones' },
  { key: 'visibility', label: 'Section Controls' },
  { key: 'security', label: 'Password' },
];

export const AdminSettings = () => {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['adminProfile'], queryFn: getAdminProfile });
  const profile = data?.data;

  const [tab, setTab] = useState<TabKey>('profile');
  const [form, setForm] = useState<Profile>(DEFAULT_PROFILE);
  const [rolesText, setRolesText] = useState(DEFAULT_PROFILE.roles.join(', '));
  const [highlightsText, setHighlightsText] = useState(DEFAULT_PROFILE.highlights.join('\n'));
  const [earlyLearningsText, setEarlyLearningsText] = useState(DEFAULT_PROFILE.earlyLearnings.join('\n'));
  const [languagesText, setLanguagesText] = useState(DEFAULT_PROFILE.languages.join('\n'));
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });

  useEffect(() => {
    if (profile) {
      const merged: Profile = {
        ...DEFAULT_PROFILE,
        ...profile,
        sectionVisibility: {
          ...DEFAULT_PROFILE.sectionVisibility,
          ...(profile.sectionVisibility || {}),
        },
        stats: profile.stats?.length ? profile.stats : DEFAULT_PROFILE.stats,
        milestones: profile.milestones?.length ? profile.milestones : DEFAULT_PROFILE.milestones,
        roles: profile.roles?.length ? profile.roles : DEFAULT_PROFILE.roles,
        highlights: profile.highlights?.length ? profile.highlights : DEFAULT_PROFILE.highlights,
        earlyLearnings: profile.earlyLearnings?.length ? profile.earlyLearnings : DEFAULT_PROFILE.earlyLearnings,
        languages: profile.languages?.length ? profile.languages : DEFAULT_PROFILE.languages,
      };
      setForm(merged);
      setRolesText(merged.roles.join(', '));
      setHighlightsText(merged.highlights.join('\n'));
      setEarlyLearningsText(merged.earlyLearnings.join('\n'));
      setLanguagesText(merged.languages.join('\n'));
    }
  }, [profile]);

  const updateMutation = useMutation({
    mutationFn: updateAdminProfile,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['adminProfile'] });
      qc.invalidateQueries({ queryKey: ['profile'] });
      toast.success('Portfolio settings saved');
    },
    onError: (e: any) => toast.error(e.response?.data?.message || 'Failed to update'),
  });

  const pwMutation = useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      toast.success('Password changed');
      setPwForm({ currentPassword: '', newPassword: '' });
    },
    onError: (e: any) => toast.error(e.response?.data?.message || 'Failed to change password'),
  });

  const saveAll = () => {
    const payload: Profile = {
      ...form,
      cvUrl: form.resumeDownloadUrl,
      roles: rolesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      highlights: highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      earlyLearnings: earlyLearningsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      languages: languagesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    updateMutation.mutate(payload);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const res = await uploadImage(file);
      const url = res?.data?.url;
      if (url) {
        setForm((prev) => ({ ...prev, photo: url }));
        toast.success('Photo uploaded! Click Save Changes to persist.');
      }
    } catch {
      toast.error('Image upload failed (check Cloudinary env config or paste an image URL)');
    } finally {
      setUploadingPhoto(false);
    }
  };

  if (isLoading) return <Skeleton className="h-96" />;

  return (
    <>
      <SEO title="Settings" />
      <div className="max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">A-to-Z Site &amp; Profile Control</h1>
            <p className="text-xs text-secondary-muted mt-1">
              Manage Hero, Photo, Resume, WhatsApp, About, Stats, Milestones, and Section Visibility.
            </p>
          </div>
          {tab !== 'security' && (
            <Button onClick={saveAll} loading={updateMutation.isPending}>
              Save All Changes
            </Button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`px-4 py-2 rounded-lg text-xs font-medium border transition-colors ${
                tab === t.key
                  ? 'border-accent/40 bg-accent-subtle text-accent'
                  : 'border-border bg-surface text-secondary hover:text-primary'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'profile' && (
          <Card className="space-y-4">
            <h2 className="text-lg font-bold">Hero &amp; Identity</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input label="Navbar Wordmark" value={form.wordmark} onChange={(e) => setForm({ ...form, wordmark: e.target.value })} />
              <Input label="Primary Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
              <Input label="Hero Status Badge" value={form.heroBadge} onChange={(e) => setForm({ ...form, heroBadge: e.target.value })} />
            </div>
            <Input
              label="Typing Roles (comma separated)"
              value={rolesText}
              onChange={(e) => setRolesText(e.target.value)}
            />
            <Input
              label="Hero Bold Tagline"
              value={form.heroTagline || ''}
              onChange={(e) => setForm({ ...form, heroTagline: e.target.value })}
            />
            <TextArea label="Hero Bio / Description" rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              <Input label="Birth Date" value={form.birthDate} onChange={(e) => setForm({ ...form, birthDate: e.target.value })} />
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-end gap-3">
                <div className="flex-1 min-w-[240px]">
                  <Input label="Profile Photo URL" value={form.photo} onChange={(e) => setForm({ ...form, photo: e.target.value })} />
                </div>
                <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface-muted px-4 text-xs font-medium text-primary hover:border-accent/50">
                  <Upload className="w-4 h-4 text-accent" />
                  <span>{uploadingPhoto ? 'Uploading...' : 'Upload Photo'}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} disabled={uploadingPhoto} />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Live Portrait (/images/hero.jpg)', value: '/images/hero.jpg' },
                  { label: 'Card Portrait (/assets/images/profile-card.jpg)', value: '/assets/images/profile-card.jpg' },
                ].map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, photo: preset.value }))}
                    className="rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs hover:border-accent/50"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              {form.photo && (
                <img src={form.photo} alt="Preview" className="h-20 w-20 rounded-xl object-cover border border-border" />
              )}
            </div>
            <label className="flex items-center gap-2 text-sm text-primary pt-1">
              <input
                type="checkbox"
                checked={form.availability}
                onChange={(e) => setForm({ ...form, availability: e.target.checked })}
              />
              Available for work
            </label>
            <Button onClick={saveAll} loading={updateMutation.isPending}>
              Save Profile Changes
            </Button>
          </Card>
        )}

        {tab === 'links' && (
          <Card className="space-y-4">
            <h2 className="text-lg font-bold">Resume, WhatsApp &amp; Social Links</h2>
            <Input
              label="Resume View URL (Google Drive Share Link)"
              value={form.resumeViewUrl}
              onChange={(e) => setForm({ ...form, resumeViewUrl: e.target.value })}
            />
            <Input
              label="Resume Direct Download URL"
              value={form.resumeDownloadUrl}
              onChange={(e) => setForm({ ...form, resumeDownloadUrl: e.target.value })}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <Input
              label="WhatsApp Link (e.g. https://wa.me/8801942791004)"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(['github', 'linkedin', 'twitter', 'discord', 'fiverr'] as const).map((s) => (
                <Input
                  key={s}
                  label={s.charAt(0).toUpperCase() + s.slice(1)}
                  value={form[s] || ''}
                  onChange={(e) => setForm({ ...form, [s]: e.target.value })}
                />
              ))}
            </div>
            <Button onClick={saveAll} loading={updateMutation.isPending}>
              Save Resume &amp; Links
            </Button>
          </Card>
        )}

        {tab === 'about' && (
          <div className="space-y-6">
            <Card className="space-y-4">
              <h2 className="text-lg font-bold">About Content</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Headline Line 1"
                  value={form.aboutHeadline}
                  onChange={(e) => setForm({ ...form, aboutHeadline: e.target.value })}
                />
                <Input
                  label="Headline Line 2 (Accent)"
                  value={form.aboutHeadlineAccent}
                  onChange={(e) => setForm({ ...form, aboutHeadlineAccent: e.target.value })}
                />
              </div>
              <TextArea label="About Intro" rows={3} value={form.aboutIntro} onChange={(e) => setForm({ ...form, aboutIntro: e.target.value })} />
              <TextArea label="Coding Journey" rows={3} value={form.codingJourney} onChange={(e) => setForm({ ...form, codingJourney: e.target.value })} />
              <TextArea label="Background Story" rows={3} value={form.backgroundStory} onChange={(e) => setForm({ ...form, backgroundStory: e.target.value })} />
              <TextArea label="Personal Interests" rows={2} value={form.interests} onChange={(e) => setForm({ ...form, interests: e.target.value })} />
              <TextArea label="What Drives Me" rows={2} value={form.whatDrivesMe} onChange={(e) => setForm({ ...form, whatDrivesMe: e.target.value })} />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <TextArea
                  label="Highlights (one per line)"
                  rows={5}
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                />
                <TextArea
                  label="Early Learnings (one per line)"
                  rows={5}
                  value={earlyLearningsText}
                  onChange={(e) => setEarlyLearningsText(e.target.value)}
                />
                <TextArea
                  label="Languages (one per line)"
                  rows={5}
                  value={languagesText}
                  onChange={(e) => setLanguagesText(e.target.value)}
                />
              </div>
            </Card>

            <Card className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Quick Stats</h2>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  icon={<Plus size={14} />}
                  onClick={() => setForm({ ...form, stats: [...form.stats, { label: 'Stat', value: '0' }] })}
                >
                  Add Stat
                </Button>
              </div>
              <div className="space-y-3">
                {form.stats.map((st, idx) => (
                  <div key={idx} className="grid grid-cols-5 gap-3 items-end">
                    <div className="col-span-2">
                      <Input
                        label="Label"
                        value={st.label}
                        onChange={(e) => {
                          const next = [...form.stats];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setForm({ ...form, stats: next });
                        }}
                      />
                    </div>
                    <div className="col-span-2">
                      <Input
                        label="Value"
                        value={st.value}
                        onChange={(e) => {
                          const next = [...form.stats];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setForm({ ...form, stats: next });
                        }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, stats: form.stats.filter((_, i) => i !== idx) })}
                      className="h-10 flex items-center justify-center rounded-lg border border-border text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Learning Milestones</h2>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  icon={<Plus size={14} />}
                  onClick={() =>
                    setForm({
                      ...form,
                      milestones: [
                        ...form.milestones,
                        { phase: 'Phase', period: '2026', title: 'New Milestone', description: '' },
                      ],
                    })
                  }
                >
                  Add Milestone
                </Button>
              </div>
              <div className="space-y-4">
                {form.milestones.map((m, idx) => (
                  <div key={idx} className="rounded-xl border border-border bg-surface-muted/60 p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-accent">Milestone #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, milestones: form.milestones.filter((_, i) => i !== idx) })}
                        className="text-red-400 hover:underline text-xs flex items-center gap-1"
                      >
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Input
                        label="Phase"
                        value={m.phase}
                        onChange={(e) => {
                          const next = [...form.milestones];
                          next[idx] = { ...next[idx], phase: e.target.value };
                          setForm({ ...form, milestones: next });
                        }}
                      />
                      <Input
                        label="Period"
                        value={m.period}
                        onChange={(e) => {
                          const next = [...form.milestones];
                          next[idx] = { ...next[idx], period: e.target.value };
                          setForm({ ...form, milestones: next });
                        }}
                      />
                    </div>
                    <Input
                      label="Title"
                      value={m.title}
                      onChange={(e) => {
                        const next = [...form.milestones];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setForm({ ...form, milestones: next });
                      }}
                    />
                    <TextArea
                      label="Description"
                      rows={2}
                      value={m.description}
                      onChange={(e) => {
                        const next = [...form.milestones];
                        next[idx] = { ...next[idx], description: e.target.value };
                        setForm({ ...form, milestones: next });
                      }}
                    />
                  </div>
                ))}
              </div>
              <Button onClick={saveAll} loading={updateMutation.isPending}>
                Save About &amp; Milestones
              </Button>
            </Card>
          </div>
        )}

        {tab === 'visibility' && (
          <Card className="space-y-4">
            <h2 className="text-lg font-bold">Section Visibility Controls</h2>
            <p className="text-xs text-secondary-muted">
              Turn any section on or off across the live portfolio homepage and navigation.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {(
                [
                  ['trustBar', 'Trust Bar & Ticker'],
                  ['about', 'About Section'],
                  ['skills', 'Skills Section'],
                  ['projects', 'Projects Section'],
                  ['services', 'Services & Process'],
                  ['education', 'Education & Timeline'],
                  ['certificates', 'Certificates & Internships'],
                  ['github', 'GitHub Open Source'],
                  ['blog', 'Latest Articles (Blog)'],
                  ['testimonials', 'Testimonials'],
                  ['resume', 'Resume Section'],
                  ['contact', 'Contact Section'],
                  ['finalCta', 'Final CTA Banner'],
                  ['aiAssistant', 'AI Assistant Widget'],
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-muted/70 px-4 py-3 text-sm cursor-pointer"
                >
                  <span>{label}</span>
                  <input
                    type="checkbox"
                    checked={form.sectionVisibility[key]}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        sectionVisibility: {
                          ...form.sectionVisibility,
                          [key]: e.target.checked,
                        },
                      })
                    }
                  />
                </label>
              ))}
            </div>
            <Button onClick={saveAll} loading={updateMutation.isPending}>
              Save Visibility Settings
            </Button>
          </Card>
        )}

        {tab === 'security' && (
          <Card className="space-y-4 max-w-lg">
            <h2 className="text-lg font-bold">Change Admin Password</h2>
            <Input
              label="Current Password"
              type="password"
              value={pwForm.currentPassword}
              onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
            />
            <Input
              label="New Password"
              type="password"
              value={pwForm.newPassword}
              onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
            />
            <Button onClick={() => pwMutation.mutate(pwForm)} loading={pwMutation.isPending}>
              Change Password
            </Button>
          </Card>
        )}
      </div>
    </>
  );
};
