import { Banknote, Calendar, CreditCard, MoreHorizontal } from "lucide-react";
import ProfileAvatar from "./ui/ProfileAvatar";
import CalendarDay from "./ui/CalendarDay";
import EventCard from "./ui/EventCard";

export default function RightPanel() {
  return (
    <div className="space-y-8">
      {/* profile card */}
      <div className="bg-transparent p-6">
        <div className="flex justify-end mb-4">
          <MoreHorizontal size={20} className="text-zinc-500" />
        </div>

        <ProfileAvatar src="/user-2.png" name="Micheal Kaiser" title="Financial Advisor" />
      </div>

      {/* financial calendar */}
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-zinc-900">My Agenda</h3>
          <button className="text-sm text-blue-600 hover:underline">
            View All
          </button>
        </div>

        {/* calendar days */}
        <div className="grid grid-cols-7 gap-2 text-center mb-6">
          <CalendarDay day="Mon" date="12" />
          <CalendarDay day="Tue" date="13" isActive={true} />
          <CalendarDay day="Wed" date="14" />
          <CalendarDay day="Thu" date="15" />
          <CalendarDay day="Fri" date="16" />
          <CalendarDay day="Sat" date="17" />
          <CalendarDay day="Sun" date="18" />
        </div>
      </div>

      {/* upcoming events */}
      <div className="space-y-4">
        <EventCard
          time="12:30 - 13:30"
          title="Quaterly Review with N. Noa"
          participants={2}
          icon={Calendar}
        />
        <EventCard
          time="14:30 - 15:15"
          title="Payment Reminder: Utility Bill"
          icon={CreditCard}
        />
        <EventCard
          time="16:30 - 17:00"
          title="Investment Call: New Portfolio"
          icon={Banknote}
        />
        <EventCard
          time="18:30 - 19:00"
          title="Meeting with S. Itoshi"
          participants={1}
          icon={Banknote}
        />
      </div>

      <button className="w-full mt-6 bg-zinc-50 border border-zinc-300 text-zinc-800 cursor-pointer duration-100 ease-in hover:shadow-xl text-sm py-3 rounded-lg hover:bg-zinc-200 transition-colors">
        All Upcoming Events
      </button>
    </div>
  );
}
