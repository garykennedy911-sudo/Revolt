import React, { useState, useEffect } from 'react';
import type { Task } from './types';

interface TaskEditModalProps {
    taskToEdit: Task | null;
    onClose: () => void;
    onSave: (taskData: Task | Omit<Task, 'id'>) => void;
}

const TaskEditModal: React.FC<TaskEditModalProps> = ({ taskToEdit, onClose, onSave }) => {
    const [title, setTitle] = useState('');
    const [link, setLink] = useState('');
    const [reward, setReward] = useState('');
    const [type, setType] = useState<'link' | 'referral'>('link');
    const [requiredReferrals, setRequiredReferrals] = useState('');

    const isEditing = taskToEdit !== null;

    useEffect(() => {
        if (isEditing) {
            setTitle(taskToEdit.title);
            setReward(String(taskToEdit.reward));
            setType(taskToEdit.type);
            setLink(taskToEdit.link || '');
            setRequiredReferrals(String(taskToEdit.requiredReferrals || ''));
        } else {
            setTitle('');
            setLink('');
            setReward('');
            setType('link');
            setRequiredReferrals('');
        }
    }, [taskToEdit, isEditing]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const rewardValue = parseFloat(reward);
        
        let isValid = title && !isNaN(rewardValue) && rewardValue > 0;
        let finalTaskData: Omit<Task, 'id'>;

        if (type === 'link') {
            if (!link) isValid = false;
            finalTaskData = { title, reward: rewardValue, type, link };
        } else { // referral
            const referralsValue = parseInt(requiredReferrals, 10);
            if (isNaN(referralsValue) || referralsValue <= 0) isValid = false;
            finalTaskData = { title, reward: rewardValue, type, requiredReferrals: referralsValue };
        }
        
        if (!isValid) {
            alert('يرجى ملء جميع الحقول المطلوبة بمحتوى صحيح.');
            return;
        }

        if (isEditing) {
            onSave({ ...taskToEdit, ...finalTaskData });
        } else {
            onSave(finalTaskData);
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" 
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md" 
                onClick={e => e.stopPropagation()} 
                dir="rtl"
            >
                <h2 className="text-2xl font-bold text-white mb-4">{isEditing ? 'تعديل المهمة' : 'إضافة مهمة جديدة'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">عنوان المهمة</label>
                        <input type="text" name="title" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-gray-700 text-white border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:border-yellow-500" required />
                    </div>
                    <div>
                        <label htmlFor="type" className="block text-sm font-medium text-gray-300 mb-1">نوع المهمة</label>
                        <select name="type" id="type" value={type} onChange={(e) => setType(e.target.value as 'link' | 'referral')} className="w-full bg-gray-700 text-white border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:border-yellow-500">
                            <option value="link">مهمة رابط</option>
                            <option value="referral">مهمة دعوة</option>
                        </select>
                    </div>

                    {type === 'link' ? (
                        <div>
                            <label htmlFor="link" className="block text-sm font-medium text-gray-300 mb-1">الرابط</label>
                            <input type="url" name="link" id="link" value={link} onChange={(e) => setLink(e.target.value)} className="w-full bg-gray-700 text-white border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:border-yellow-500" required />
                        </div>
                    ) : (
                        <div>
                            <label htmlFor="requiredReferrals" className="block text-sm font-medium text-gray-300 mb-1">عدد الدعوات المطلوبة</label>
                            <input type="number" name="requiredReferrals" id="requiredReferrals" value={requiredReferrals} onChange={(e) => setRequiredReferrals(e.target.value)} className="w-full bg-gray-700 text-white border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:border-yellow-500" min="1" step="1" required />
                        </div>
                    )}

                     <div>
                        <label htmlFor="reward" className="block text-sm font-medium text-gray-300 mb-1">المكافأة ($)</label>
                        <input type="number" name="reward" id="reward" value={reward} onChange={(e) => setReward(e.target.value)} className="w-full bg-gray-700 text-white border border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:border-yellow-500" min="0.01" step="0.01" required />
                    </div>
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition">إلغاء</button>
                        <button type="submit" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded-lg transition">حفظ</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskEditModal;
