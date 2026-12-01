import React, { useState } from 'react';
import { Calendar, ChevronRight, ArrowUpRight, Clock } from 'lucide-react';
import { StatusBadge, FormatBadge } from '../UI/Badge';
import { getTaskWeek } from '../../data/mockData';

const WEEKS = [1, 2, 3, 4, 5, 6];

export function UpcomingTasks({ tasks = [], onSelectTask, onNavigateTasks }) {
  const [selectedWeek, setSelectedWeek] = useState(1);

  const weekTasks = tasks.filter((t) => getTaskWeek(t) === selectedWeek);
  const isWeekLive = weekTasks.length > 0;

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-subtle flex flex-col h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <span>Weekly Tasks</span>
            {isWeekLive ? (
              <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live ({weekTasks.length})
              </span>
            ) : (
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 font-semibold">
                To be updated
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {isWeekLive
              ? `Tasks live for Week ${selectedWeek}`
              : `Schedule for Week ${selectedWeek}`}
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <select
            value={selectedWeek}
            onChange={(e) => setSelectedWeek(Number(e.target.value))}
            aria-label="Select week"
            className="bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-3 py-1.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 cursor-pointer"
          >
            {WEEKS.map((wk) => {
              const wkLive = tasks.some((t) => getTaskWeek(t) === wk);
              return (
                <option key={wk} value={wk}>
                  Week {wk} {wkLive ? '(Live)' : ''}
                </option>
              );
            })}
          </select>

          <button
            onClick={onNavigateTasks}
            className="text-xs font-semibold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer hover:underline whitespace-nowrap"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="divide-y divide-slate-100 flex-1 flex flex-col justify-start max-h-[380px] overflow-y-auto pr-1">
        {!isWeekLive ? (
          <div className="py-12 text-center my-auto">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-800">To be updated</p>
            <p className="text-xs text-slate-500 mt-1">
              Tasks for Week {selectedWeek} are not live yet and will be updated soon.
            </p>
          </div>
        ) : (
          weekTasks.map((task) => {
            const isGraded =
              task.pointsAwarded !== null &&
              task.pointsAwarded !== undefined &&
              task.submissionStatus !== 'pending_review';

            return (
              <div
                key={task.id}
                className="py-4 first:pt-4 last:pb-2 group hover:bg-slate-50/70 -mx-2 px-2 rounded-xl transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <FormatBadge type={task.submissionType} />
                      <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        Due {task.deadline}
                      </span>
                      {isGraded ? (
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                          Earned: {task.pointsAwarded}/{task.points} pts
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-full">
                          +{task.points} pts
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-1">
                      {task.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {task.shortDescription}
                    </p>
                  </div>

                  <div className="shrink-0 flex flex-col items-end gap-2 pt-1">
                    <StatusBadge status={task.status} />
                    <button
                      onClick={() => onSelectTask(task)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        task.status === 'completed'
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                          : 'bg-orange-500 text-white hover:bg-orange-600 shadow-xs'
                      }`}
                    >
                      <span>{task.status === 'completed' ? 'View' : 'View Task'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
