import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-2xl font-extrabold">
            {user?.name?.[0]}
          </div>

          <div className="flex-1 text-3xl font-[lale]">
            <div className=" font-extrabold">
              {user?.name}
            </div>
            <div className="text-xl text-slate-500 dark:text-slate-400">
              {user?.email}
            </div>
          </div>

          <div className="text-right space-y-1">
            <Badge tone="neutral">{user?.role}</Badge>
            <div className="text-sm font-[yekan] text-slate-500 dark:text-slate-400">
              آخرین ورود: امروز
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="font-[lale] mb-3">حساب کاربری و امنیت</div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="font-[lale] text-slate-500 dark:text-slate-400">
              نام کاربر
            </span>
            <span className="font-[yekan]">
              {user?.name}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-[lale] text-slate-500 dark:text-slate-400">
              ایمیل
            </span>
            <span className="font-[yekan]">
              {user?.email}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-[lale] text-slate-500 dark:text-slate-400">
              نقش
            </span>
            <span className="font-[yekan]">
              {user?.role}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-[lale] text-slate-500 dark:text-slate-400">
              رمز عبور
            </span>
            <button
              disabled
              className="text-sm font-[yekan] opacity-50 cursor-not-allowed"
            >
              تغییر رمز عبور
            </button>
          </div>
        </div>
      </Card>

      {/* Activity Log */}
      <Card className="p-4">
        <div className="font-[lale] text-xl mb-3">فعالیت‌های اخیر</div>

        <div className="space-y-2 font-[yekan]">
          {[
            "ورود به داشبورد",
            "مشاهده صفحه تحلیل‌ها",
            "مشاهده لیست دستگاه‌ها",
            "تغییر تم نمایش",
            "خروج از حساب کاربری",
          ].map((item, i) => (
            <div
              key={i}
              className="flex justify-between text-sm border-b border-slate-200/40 dark:border-slate-700/40 pb-2"
            >
              <span>{item}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {i + 1} ساعت قبل
              </span>
            </div>
          ))}
        </div>
      </Card>

    </div>
  );
}
