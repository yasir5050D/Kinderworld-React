import { BellRing, Image as ImageIcon, Users } from 'lucide-react';

const pageMatrix = [
  {
    pageName: 'Home Page',
    type: 'Static',
    description: 'Fixed landing page with highlights and welcome message.',
    adminControl: 'No',
  },
  {
    pageName: 'Gallery',
    type: 'Dynamic',
    description: 'Photo/video gallery with categories such as events and activities.',
    adminControl: 'Yes',
  },
  {
    pageName: 'Contact Us',
    type: 'Static',
    description: 'School address, map, phone number, and email.',
    adminControl: 'No',
  },
  {
    pageName: 'Teachers List',
    type: 'Dynamic',
    description: 'Teacher profiles with photos, names, designations, and bios.',
    adminControl: 'Yes',
  },
  {
    pageName: 'Notifications / Announcements',
    type: 'Dynamic',
    description: 'Latest news, circulars, and announcements.',
    adminControl: 'Yes',
  },
];

export default function AdminOverview({ onNavigateTab, isDarkMode }) {
  return (
    <div className="space-y-5">
      <section className="grid grid-cols-1 gap-4 2xl:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
        <article
          className={`rounded-[24px] border p-5 shadow-sm md:p-7 ${isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200/70 bg-white'
            }`}
        >
          <h3 className={`font-maven-pro text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
            Configure The Admin System
          </h3>
          <p className={`mt-3 max-w-2xl text-base leading-7 ${isDarkMode ? 'text-slate-300' : 'text-slate-500'}`}>
            Secure backend to manage gallery, teachers, and notifications with module-based uploads and
            database URL mapping.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigateTab('gallery-items')}
              title="Open Gallery Module"
              aria-label="Open Gallery Module"
              className="rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600"
            >
              Open Gallery
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('teachers')}
              title="Open Teachers Module"
              aria-label="Open Teachers Module"
              className={`rounded-full border px-6 py-2.5 text-sm font-semibold ${isDarkMode
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
            >
              Open Teachers
            </button>
          </div>
        </article>

        <aside className="space-y-3">
          <h3 className={`font-maven-pro text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
            Quick Actions
          </h3>
          <button
            type="button"
            onClick={() => onNavigateTab('gallery-items')}
            title="Go to Gallery Management"
            aria-label="Go to Gallery Management"
            className={`flex w-full items-center gap-4 rounded-[22px] border p-4 text-left shadow-sm ${isDarkMode
                ? 'border-slate-700 bg-slate-900 hover:bg-slate-800'
                : 'border-slate-200/70 bg-white hover:bg-slate-50'
              }`}
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <ImageIcon size={22} />
            </span>
            <span>
              <span className={`block font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                Add New Gallery Item
              </span>
              <span className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                Create photos and videos for events and activities.
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('teachers')}
            title="Go to Teacher Management"
            aria-label="Go to Teacher Management"
            className={`flex w-full items-center gap-4 rounded-[22px] border p-4 text-left shadow-sm ${isDarkMode
                ? 'border-slate-700 bg-slate-900 hover:bg-slate-800'
                : 'border-slate-200/70 bg-white hover:bg-slate-50'
              }`}
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-700">
              <Users size={22} />
            </span>
            <span>
              <span className={`block font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                Add Teacher Profile
              </span>
              <span className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                Maintain teacher details with photos.
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('notifications-items')}
            title="Go to Notifications Management"
            aria-label="Go to Notifications Management"
            className={`flex w-full items-center gap-4 rounded-[22px] border p-4 text-left shadow-sm ${isDarkMode
                ? 'border-slate-700 bg-slate-900 hover:bg-slate-800'
                : 'border-slate-200/70 bg-white hover:bg-slate-50'
              }`}
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
              <BellRing size={22} />
            </span>
            <span>
              <span className={`block font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                Publish Notification
              </span>
              <span className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                Share latest circulars and school announcements.
              </span>
            </span>
          </button>
        </aside>
      </section>
    </div>
  );
}
