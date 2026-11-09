import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  User,
  Users,
  MessageSquare,
  ThumbsUp,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  Send,
  Check,
  XCircle,
} from 'lucide-react';
import { Badge } from '../Common/Badge';

export const SlotModal = ({ isOpen, onClose, slot, onSlotUpdated }) => {
  const { user } = useAuth();
  const [reactions, setReactions] = useState([]);
  const [reactionsSummary, setReactionsSummary] = useState({ acknowledgements: 0, likes: 0, doubts: [] });
  const [newComment, setNewComment] = useState('');
  const [commentType, setCommentType] = useState('doubt');
  const [loadingReaction, setLoadingReaction] = useState(false);

  // Teacher reaction state
  const [teacherStatus, setTeacherStatus] = useState('accepted');
  const [teacherReason, setTeacherReason] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [preferredDay, setPreferredDay] = useState('Monday');
  const [submittingTeacherReaction, setSubmittingTeacherReaction] = useState(false);

  // Admin response state
  const [adminAction, setAdminAction] = useState('approved');
  const [adminComment, setAdminComment] = useState('');
  const [resolvingTeacherRequest, setResolvingTeacherRequest] = useState(false);

  const fetchReactions = async () => {
    if (!slot?._id) return;
    try {
      const res = await api.get(`/reactions/slot/${slot._id}`);
      if (res.data.success) {
        setReactions(res.data.reactions);
        setReactionsSummary(res.data.summary);
      }
    } catch (err) {
      console.error('Error fetching reactions:', err);
    }
  };

  useEffect(() => {
    if (slot?._id && isOpen) {
      fetchReactions();
      if (slot.teacherReaction?.status) {
        setTeacherStatus(slot.teacherReaction.status);
      }
    }
  }, [slot?._id, isOpen]);

  if (!isOpen || !slot) return null;

  const isTeacher = user?.role === 'teacher';
  const isStudent = user?.role === 'student';
  const isAdmin = user?.role === 'admin';
  const isMyAssignedSlot = isTeacher && (slot.teacher?._id === user._id || slot.teacher === user._id);

  // Student reaction handler (Like, Acknowledge, or Doubt)
  const handleStudentReaction = async (type) => {
    try {
      setLoadingReaction(true);
      const res = await api.post(`/reactions/slot/${slot._id}`, {
        type,
        comment: type === 'doubt' || type === 'comment' ? newComment : '',
      });
      if (res.data.success) {
        setNewComment('');
        fetchReactions();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit reaction.');
    } finally {
      setLoadingReaction(false);
    }
  };

  // Teacher reaction submit
  const handleTeacherSubmit = async (status) => {
    try {
      setSubmittingTeacherReaction(true);
      const payload = {
        status,
        comment: teacherReason,
        requestedChange:
          status === 'change_requested'
            ? { preferredTime, preferredDay, reason: teacherReason }
            : undefined,
      };
      const res = await api.post(`/timetable/${slot._id}/react`, payload);
      if (res.data.success) {
        onSlotUpdated(res.data.slot);
        onClose();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit teacher reaction.');
    } finally {
      setSubmittingTeacherReaction(false);
    }
  };

  // Admin resolve teacher change request
  const handleAdminResolve = async (action) => {
    try {
      setResolvingTeacherRequest(true);
      const payload = {
        adminResponse: action,
        adminComment,
        newTime: slot.teacherReaction?.requestedChange?.preferredTime,
        newDay: slot.teacherReaction?.requestedChange?.preferredDay,
      };
      const res = await api.post(`/timetable/${slot._id}/resolve-reaction`, payload);
      if (res.data.success) {
        onSlotUpdated(res.data.slot);
        onClose();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to resolve change request.');
    } finally {
      setResolvingTeacherRequest(false);
    }
  };

  const courseColor = slot.course?.color || '#2563EB';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-fade-in text-left"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Banner color-coded by course */}
          <div className="px-6 py-5 text-white" style={{ backgroundColor: courseColor }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-black/25 text-white">
                  {slot.course?.code || 'COURSE'}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/20 text-white">
                  {slot.slotType === 'recurring' ? `Weekly Recurring • ${slot.dayOfWeek}` : `One-Time • ${new Date(slot.specificDate).toLocaleDateString()}`}
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/35 flex items-center justify-center text-white transition-colors"
              >
                ✕
              </button>
            </div>
            <h2 className="text-2xl font-bold mt-2">{slot.course?.name}</h2>
            <p className="text-white/85 text-sm">{slot.batch?.name}</p>
          </div>

          <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
            {/* Slot Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-sm">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400" />
                <div>
                  <div className="text-xs text-slate-400">Class Timing</div>
                  <div className="font-semibold text-slate-800 dark:text-slate-100">{slot.startTime} – {slot.endTime}</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {slot.locationType === 'online' ? (
                  <Video className="w-4 h-4 text-emerald-500" />
                ) : (
                  <MapPin className="w-4 h-4 text-rose-500" />
                )}
                <div>
                  <div className="text-xs text-slate-400">Location</div>
                  <div className="font-semibold text-slate-800 dark:text-slate-100">
                    {slot.locationType === 'online' ? 'Online Session' : slot.room || 'Room assigned'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-blue-500" />
                <div>
                  <div className="text-xs text-slate-400">Instructor</div>
                  <div className="font-semibold text-slate-800 dark:text-slate-100">{slot.teacher?.name || 'TBA'}</div>
                </div>
              </div>
            </div>

            {/* Online Link if applicable */}
            {slot.locationType === 'online' && slot.onlineLink && (
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-emerald-800 dark:text-emerald-300">
                  <Video className="w-4 h-4" />
                  <span>Online meeting link is active</span>
                </div>
                <a
                  href={slot.onlineLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  Join Class Now
                </a>
              </div>
            )}

            {/* Slot Notes */}
            {slot.notes && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Session Agenda / Notes</h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  {slot.notes}
                </p>
              </div>
            )}

            {/* Teacher Reaction Section */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>Teacher Slot Availability & Reaction</span>
                  {slot.teacherReaction?.status === 'accepted' && <Badge variant="success">Accepted</Badge>}
                  {slot.teacherReaction?.status === 'change_requested' && <Badge variant="warning">Change Requested</Badge>}
                  {slot.teacherReaction?.status === 'unavailable' && <Badge variant="danger">Marked Unavailable</Badge>}
                  {(!slot.teacherReaction?.status || slot.teacherReaction?.status === 'pending') && (
                    <Badge variant="neutral">Pending Review</Badge>
                  )}
                </h4>
              </div>

              {/* Show details if change requested */}
              {slot.teacherReaction?.status === 'change_requested' && (
                <div className="text-xs space-y-1.5 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200">
                  <div><strong>Requested Day/Time:</strong> {slot.teacherReaction.requestedChange?.preferredDay} ({slot.teacherReaction.requestedChange?.preferredTime || 'Flexible'})</div>
                  <div><strong>Reason:</strong> {slot.teacherReaction.requestedChange?.reason || 'No reason provided'}</div>
                  <div><strong>Admin Status:</strong> <span className="capitalize font-semibold">{slot.teacherReaction.adminResponse || 'pending'}</span></div>
                  {slot.teacherReaction.adminComment && (
                    <div><strong>Admin Remark:</strong> {slot.teacherReaction.adminComment}</div>
                  )}
                </div>
              )}

              {/* Teacher controls (if logged in as this slot's teacher) */}
              {isMyAssignedSlot && (
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-3">
                  <p className="text-xs text-slate-500">Respond to this schedule slot:</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => handleTeacherSubmit('accepted')}
                      disabled={submittingTeacherReaction}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow"
                    >
                      <CheckCircle className="w-3.5 h-3.5" /> Accept Slot
                    </button>
                    <button
                      onClick={() => setTeacherStatus('change_requested')}
                      className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow"
                    >
                      <AlertCircle className="w-3.5 h-3.5" /> Request Change
                    </button>
                    <button
                      onClick={() => handleTeacherSubmit('unavailable')}
                      disabled={submittingTeacherReaction}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Mark Unavailable
                    </button>
                  </div>

                  {teacherStatus === 'change_requested' && (
                    <div className="space-y-2 p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-xs">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-slate-500 mb-1">Preferred Day</label>
                          <select
                            value={preferredDay}
                            onChange={(e) => setPreferredDay(e.target.value)}
                            className="w-full px-2 py-1 border rounded bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                          >
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d) => (
                              <option key={d} value={d}>{d}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-slate-500 mb-1">Preferred Time (e.g. 15:30 - 17:00)</label>
                          <input
                            type="text"
                            placeholder="e.g. 15:30 - 17:00"
                            value={preferredTime}
                            onChange={(e) => setPreferredTime(e.target.value)}
                            className="w-full px-2 py-1 border rounded bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-slate-500 mb-1">Reason for Change</label>
                        <input
                          type="text"
                          placeholder="Why do you need to reschedule this slot?"
                          value={teacherReason}
                          onChange={(e) => setTeacherReason(e.target.value)}
                          className="w-full px-2 py-1 border rounded bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-700"
                        />
                      </div>
                      <button
                        onClick={() => handleTeacherSubmit('change_requested')}
                        disabled={submittingTeacherReaction}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium text-xs"
                      >
                        Send Change Request to Admin
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Admin controls for pending teacher change request */}
              {isAdmin && slot.teacherReaction?.status === 'change_requested' && slot.teacherReaction?.adminResponse === 'pending' && (
                <div className="p-3 bg-amber-50/50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-800 space-y-2 text-xs">
                  <div className="font-semibold text-amber-900 dark:text-amber-200">Admin Action Required: Teacher requested change</div>
                  <input
                    type="text"
                    placeholder="Admin comment / note to teacher..."
                    value={adminComment}
                    onChange={(e) => setAdminComment(e.target.value)}
                    className="w-full px-2 py-1 border rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAdminResolve('approved')}
                      disabled={resolvingTeacherRequest}
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-medium"
                    >
                      Approve & Reschedule Slot
                    </button>
                    <button
                      onClick={() => handleAdminResolve('rejected')}
                      disabled={resolvingTeacherRequest}
                      className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded font-medium"
                    >
                      Reject Request
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Student Reactions & Questions / Doubts Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-blue-500" />
                  <span>Student Reactions & Class Doubts</span>
                </h4>
                <div className="flex items-center gap-2 text-xs">
                  <span className="flex items-center gap-1 text-slate-500">
                    <Check className="w-3.5 h-3.5 text-emerald-500" /> {reactionsSummary.acknowledgements} Acknowledged
                  </span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <ThumbsUp className="w-3.5 h-3.5 text-blue-500" /> {reactionsSummary.likes} Likes
                  </span>
                </div>
              </div>

              {/* Student Quick Reaction Buttons */}
              {isStudent && (
                <div className="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => handleStudentReaction('acknowledge')}
                    disabled={loadingReaction}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-emerald-50 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-sm transition-all"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-600" /> Acknowledge Attendance
                  </button>
                  <button
                    onClick={() => handleStudentReaction('like')}
                    disabled={loadingReaction}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-blue-50 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-sm transition-all"
                  >
                    <ThumbsUp className="w-3.5 h-3.5 text-blue-600" /> Like Session
                  </button>
                </div>
              )}

              {/* Ask Doubt / Comment Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask a question or doubt about this lecture..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && newComment.trim()) {
                      handleStudentReaction('doubt');
                    }
                  }}
                  className="flex-1 px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={() => handleStudentReaction('doubt')}
                  disabled={!newComment.trim() || loadingReaction}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition-colors disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" /> Post Doubt
                </button>
              </div>

              {/* Doubts and Comments Stream */}
              <div className="space-y-3 pt-2">
                {reactions.filter((r) => r.type === 'doubt' || r.type === 'comment').length === 0 ? (
                  <p className="text-xs text-slate-400 italic text-center py-2">No doubts posted for this class yet. Feel free to ask!</p>
                ) : (
                  reactions
                    .filter((r) => r.type === 'doubt' || r.type === 'comment')
                    .map((item) => (
                      <div
                        key={item._id}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 dark:text-slate-200">{item.user?.name}</span>
                            <Badge variant={item.user?.role === 'teacher' ? 'warning' : 'primary'}>
                              {item.user?.role}
                            </Badge>
                          </div>
                          <span className="text-[10px] text-slate-400">
                            {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 font-medium pl-1">
                          "{item.comment}"
                        </p>

                        {/* Reply if answered */}
                        {item.reply?.text && (
                          <div className="mt-2 pl-3 border-l-2 border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30 p-2 rounded-r-lg space-y-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                              <CheckCircle className="w-3 h-3 text-emerald-600" /> Instructor Reply ({item.reply.repliedBy?.name || 'Faculty'}):
                            </div>
                            <p className="text-slate-700 dark:text-slate-300">{item.reply.text}</p>
                          </div>
                        )}
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-semibold transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

