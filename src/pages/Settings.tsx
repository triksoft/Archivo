import { useEffect, useState } from 'react'
import { DashboardPage } from '../components/layout/DashboardPage'
import { supabase } from '../lib/supabase'

export default function Settings() {
    const [email, setEmail] = useState('Loading...')

const [showAccountModal, setShowAccountModal] = useState(false)
const [showNotificationsModal, setShowNotificationsModal] = useState(false)
const [showPasswordForm, setShowPasswordForm] = useState(false)
    const [newPassword, setNewPassword] = useState('')
const [confirmPassword, setConfirmPassword] = useState('')

const [savingPassword, setSavingPassword] = useState(false)
const [passwordMessage, setPasswordMessage] = useState('')
const [passwordError, setPasswordError] = useState('')
const [savingNotifications, setSavingNotifications] = useState(false)
const [notificationMessage, setNotificationMessage] = useState('')

const [emailReminders, setEmailReminders] = useState(false)



const [reminderWindow, setReminderWindow] =
  useState(30)

  useEffect(() => {
    loadUser()
    loadNotificationSettings()
  }, [])

  async function loadUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (user?.email) {
      setEmail(user.email)
    }
  }
  async function loadNotificationSettings() {
    const {
      data: { user },
    } = await supabase.auth.getUser()
  
    if (!user) return
  
    const {
        data: settings,
        error: settingsError,
      } = await supabase
      .from('user_settings')
      .select('*')
      .eq('user_id', user.id)
      .single()
  
    if (settings) {
      setEmailReminders(
        settings.email_reminders_enabled
      )
    }
  
    const {
        data: preferences,
        error: preferencesError,
      } = await supabase
      .from('reminder_preferences')
      .select('*')
      .eq('user_id', user.id)
      .single()
  
    if (preferences) {
      setReminderWindow(
        preferences.reminder_window_days
      )
    }
  }
  async function saveNotificationSettings() {
    try {
      setSavingNotifications(true)
  
      const {
        data: { user },
      } = await supabase.auth.getUser()
  
      if (!user) return
  
      const { data: settingsData, error: settingsError } =
      await supabase
      .from('user_settings')
      .upsert(
        {
          user_id: user.id,
          email_reminders_enabled: emailReminders,
        },
        {
          onConflict: 'user_id',
        }
      )
        .select()
          .select()
  
      console.log('user_settings:', settingsData)
      console.log('user_settings error:', settingsError)
  
      const {
        data: preferencesData,
        error: preferencesError,
      } = await supabase
      .from('reminder_preferences')
      .upsert(
        {
          user_id: user.id,
          frequency: 'monthly',
          reminder_window_days: reminderWindow,
        },
        {
          onConflict: 'user_id',
        }
      )
      .select()
  
      console.log(
        'reminder_preferences:',
        preferencesData
      )
  
      console.log(
        'reminder_preferences error:',
        preferencesError
      )
  
      if (settingsError || preferencesError) {
        return
      }
  
      setNotificationMessage(
        'Settings saved successfully'
      )
  
      setShowNotificationsModal(false)
    } catch (error) {
      console.error(error)
    } finally {
      setSavingNotifications(false)
    }
  }
  async function updatePassword() {
    setPasswordError('')
    setPasswordMessage('')
  
    if (newPassword.length < 6) {
      setPasswordError(
        'Password must be at least 6 characters'
      )
      return
    }
  
    if (newPassword !== confirmPassword) {
      setPasswordError(
        'Passwords do not match'
      )
      return
    }
  
    setSavingPassword(true)
  
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    })
  
    if (error) {
      setPasswordError(error.message)
    } else {
      setPasswordMessage(
        'Password updated successfully'
      )
  
      setNewPassword('')
      setConfirmPassword('')
    }
  
    setSavingPassword(false)
  }

  return (
    <DashboardPage
      title="Settings"
      description="Manage your account and notifications"
    >
      <div className="space-y-6">

        <div className="rounded-3xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">
            Account
          </h2>

          <p className="mt-4 text-sm text-muted">
            Email
          </p>

          <p className="mt-1 font-medium">
                {email}
            </p>
            <button
  onClick={() => setShowAccountModal(true)}
  className="
    mt-5
    rounded-xl
    border
    border-border
    px-4
    py-2
    text-sm
    font-medium
    hover:bg-neutral-50
  "
>
  Manage Account
</button>   
            
        </div>

        <div className="rounded-3xl border border-border bg-card p-6">

  <h2 className="text-xl font-semibold">
    Notifications
  </h2>

  <p className="mt-3 text-sm text-muted">
    Manage warranty reminder emails and alerts.
  </p>

  <button
    onClick={() => setShowNotificationsModal(true)}
    className="
      mt-5
      rounded-xl
      border
      border-border
      px-4
      py-2
      text-sm
      font-medium
      hover:bg-neutral-50
    "
  >
    Manage Notifications
  </button>

</div>

        <div className="rounded-3xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">
            Coming Soon
          </h2>

          <div className="mt-4 space-y-2 text-sm text-muted">
            <p>Family Sharing</p>
            <p>House Profiles</p>
            <p>Multi-Home Management</p>
          </div>
        </div>

      </div>
      {showAccountModal && (
  <div
  className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
  onClick={() => setShowAccountModal(false)}
>

<div
  className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl"
  onClick={(e) => e.stopPropagation()}
>

<div className="flex items-start justify-between">

  <div>
    <h2 className="text-xl font-semibold">
      Account Settings
    </h2>

    <p className="mt-1 text-sm text-muted">
      Manage your account and security
      {notificationMessage && (
  <p className="mt-3 text-sm text-green-600">
    {notificationMessage}
  </p>
)}
    </p>
  </div>

  <button
    onClick={() => setShowAccountModal(false)}
    className="
      rounded-lg
      px-2
      py-1
      text-lg
      text-muted
      hover:bg-neutral-100
    "
  >
    ✕
  </button>

</div>

      <p className="mt-4 text-sm text-muted">
        Email
      </p>

      <p className="font-medium">
        {email}
      </p>

      <div className="mt-6 rounded-2xl border border-border p-4">

  <div className="flex items-center justify-between">

    <div>
      <h3 className="font-medium">
        Security
      </h3>

      <p className="mt-1 text-sm text-muted">
        Change your account password
      </p>
    </div>

    <button
      onClick={() =>
        setShowPasswordForm(!showPasswordForm)
      }
      className="
        rounded-xl
        border
        border-border
        px-3
        py-2
        text-sm
      "
    >
      {showPasswordForm ? 'Hide' : 'Manage'}
    </button>

  </div>

  {showPasswordForm && (
    <div className="mt-6 space-y-4">

      <div>
        <label className="mb-1 block text-sm text-muted">
          New Password
        </label>

        <input
          type="password"
          value={newPassword}
          onChange={(e) =>
            setNewPassword(e.target.value)
          }
          className="
            w-full
            rounded-xl
            border
            border-border
            px-3
            py-2
          "
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-muted">
          Confirm Password
        </label>

        <input
          type="password"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(e.target.value)
          }
          className="
            w-full
            rounded-xl
            border
            border-border
            px-3
            py-2
          "
        />
      </div>

      {passwordError && (
        <p className="text-sm text-red-500">
          {passwordError}
        </p>
      )}

      {passwordMessage && (
        <p className="text-sm text-green-600">
          {passwordMessage}
        </p>
      )}

      <button
        onClick={updatePassword}
        disabled={savingPassword}
        className="
          rounded-xl
          bg-blue-600
          px-4
          py-2
          text-sm
          font-medium
          text-white
          hover:bg-blue-700
          disabled:opacity-50
        "
      >
        {savingPassword
          ? 'Updating...'
          : 'Update Password'}
      </button>

    </div>
  )}

</div>

    </div>

  </div>
)}


{showNotificationsModal && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    onClick={() => setShowNotificationsModal(false)}
  >

    <div
      className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl"
      onClick={(e) => e.stopPropagation()}
    >

      <div className="flex items-start justify-between">

        <div>
          <h2 className="text-xl font-semibold">
            Notification Settings
          </h2>

          <p className="mt-1 text-sm text-muted">
            Warranty reminder preferences
          </p>
        </div>

        <button
          onClick={() => setShowNotificationsModal(false)}
          className="
            rounded-lg
            px-2
            py-1
            text-lg
            text-muted
            hover:bg-neutral-100
          "
        >
          ✕
        </button>

      </div>

      <div className="mt-6 space-y-5">

        <div>
          <label className="block text-sm font-medium">
            Email Reminders
          </label>

          <input
            type="checkbox"
            checked={emailReminders}
            onChange={(e) =>
              setEmailReminders(e.target.checked)
            }
            className="mt-2"
          />
        </div>

        

        <div>
        <label className="block text-sm font-medium">
  Notify Me Before Expiry
</label>

          <select
            value={reminderWindow}
            onChange={(e) =>
              setReminderWindow(
                Number(e.target.value)
              )
            }
            className="
              mt-2
              w-full
              rounded-xl
              border
              border-border
              px-3
              py-2
            "
          >
            <option value={7}>7 Days</option>
            <option value={15}>15 Days</option>
            <option value={30}>30 Days</option>
            <option value={60}>60 Days</option>
          </select>
        </div>

        <div className="pt-2">
  <button
  onClick={saveNotificationSettings}
  disabled={savingNotifications}
    className="
      w-full
      rounded-xl
      bg-blue-600
      px-4
      py-2
      text-sm
      font-medium
      text-white
      hover:bg-blue-700
    "
  >
    {savingNotifications ? 'Saving...' : 'Save Changes'}
  </button>
</div>

      </div>

    </div>

  </div>
)}

</DashboardPage>
  )
}
