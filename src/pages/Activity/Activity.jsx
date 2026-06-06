import React, { useState, useMemo } from 'react';
import { Activity as ActivityIcon, FileText, ClipboardList, CheckCircle, ShoppingCart, Receipt, Filter } from 'lucide-react';
import { useData } from '../../context/DataContext';
import styles from './Activity.module.css';

const typeFilters = ['all', 'rfq', 'quotation', 'approval', 'po', 'invoice'];

export default function Activity() {
  const { activities } = useData();
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredActivities = useMemo(() => {
    return activities.filter(a => typeFilter === 'all' || a.type === typeFilter)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }, [activities, typeFilter]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getTypeIcon = (type) => {
    const icons = {
      rfq: FileText,
      quotation: ClipboardList,
      approval: CheckCircle,
      po: ShoppingCart,
      invoice: Receipt,
    };
    return icons[type] || Activity;
  };

  const getTypeColor = (type) => {
    const colors = {
      rfq: 'var(--color-secondary)',
      quotation: 'var(--color-accent)',
      approval: 'var(--color-success)',
      po: 'var(--color-primary)',
      invoice: '#8B5CF6',
    };
    return colors[type] || 'var(--color-text-secondary)';
  };

  const groupedActivities = useMemo(() => {
    const groups = {};
    filteredActivities.forEach(activity => {
      const date = new Date(activity.timestamp).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(activity);
    });
    return groups;
  }, [filteredActivities]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Activity Logs</h1>
          <p>Track all procurement activities and system events</p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.filterGroup}>
          {typeFilters.map(type => (
            <button
              key={type}
              className={`${styles.filterBtn} ${typeFilter === type ? styles.active : ''}`}
              onClick={() => setTypeFilter(type)}
            >
              {type === 'all' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.timeline}>
        {Object.keys(groupedActivities).length === 0 ? (
          <div className={styles.emptyState}>
            <ActivityIcon size={48} />
            <h3>No activities found</h3>
            <p>No activity matches the selected filter</p>
          </div>
        ) : (
          Object.entries(groupedActivities).map(([date, dayActivities]) => (
            <div key={date} className={styles.dateGroup}>
              <div className={styles.dateHeader}>{date}</div>
              <div className={styles.activities}>
                {dayActivities.map((activity, index) => {
                  const Icon = getTypeIcon(activity.type);
                  const color = getTypeColor(activity.type);
                  return (
                    <div key={activity.id} className={styles.activityItem} style={{ animationDelay: `${index * 50}ms` }}>
                      <div className={styles.activityIcon} style={{ background: `${color}20`, color }}>
                        <Icon size={18} />
                      </div>
                      <div className={styles.activityContent}>
                        <span className={styles.activityDetails}>{activity.details}</span>
                        <span className={styles.activityTime}>
                          {new Date(activity.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <span className={styles.activityType} style={{ color, background: `${color}10` }}>
                        {activity.type}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}