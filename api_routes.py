from flask import jsonify
from database import project_col, mutes_col, warnings_col
from uuid import uuid4
from datetime import datetime, timedelta

def get_dashboard_stats():
    """Get dashboard statistics"""
    try:
        # Count active groups (groups that have a groupId)
        active_groups = project_col.count_documents({'groupId': {'$ne': None}})
        
        # Mock data for now - you can enhance this with real data from your database
        total_messages = 0
        active_users = 0
        
        # Get mutes and warnings count as activity metrics
        mutes_count = mutes_col.count_documents({})
        warnings_count = warnings_col.count_documents({})
        
        return jsonify({
            'activeGroups': active_groups,
            'totalMessages': total_messages,
            'botStatus': 'Active',
            'activeUsers': active_users,
            'mutesCount': mutes_count,
            'warningsCount': warnings_count
        })
    except Exception as e:
        print(f"Error getting dashboard stats: {e}")
        return jsonify({
            'activeGroups': 0,
            'totalMessages': 0,
            'botStatus': 'Active',
            'activeUsers': 0
        })

def get_registered_groups():
    """Get all registered groups"""
    try:
        groups = list(project_col.find({'groupId': {'$ne': None}}))
        
        groups_data = []
        for group in groups:
            groups_data.append({
                'groupId': str(group.get('groupId', '')),
                'name': group.get('projectName', 'Unnamed Group'),
                'manager': group.get('manager', 'Unknown'),
                'memberCount': group.get('memberCount', 0),
                'messageCount': group.get('messageCount', 0),
                'status': 'Active' if group.get('groupId') else 'Inactive'
            })
        
        return jsonify({
            'success': True,
            'groups': groups_data
        })
    except Exception as e:
        print(f"Error getting groups: {e}")
        return jsonify({
            'success': False,
            'groups': []
        })

def generate_registration_token(data):
    """Generate a new registration token"""
    try:
        project_name = data.get('projectName')
        manager_name = data.get('managerName')
        
        if not project_name or not manager_name:
            return jsonify({
                'success': False,
                'error': 'Project name and manager name are required'
            })
        
        # Generate unique token
        token = str(uuid4())
        
        # Create project entry in database
        project_col.insert_one({
            'projectName': project_name,
            'manager': manager_name,
            'registerId': token,
            'groupId': None,
            'createdAt': datetime.now(),
            'controls': {
                'status': True,
                'rateLimit': True,
                'rateLimitThreshold': 10,
                'rateLimitTimeout': 10,
                'profanityFilter': True,
                'welcomeNewUsers': True,
                'register': False
            }
        })
        
        return jsonify({
            'success': True,
            'token': token,
            'projectName': project_name
        })
    except Exception as e:
        print(f"Error generating token: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        })

def get_bot_status():
    """Get current bot status"""
    try:
        active_groups = project_col.count_documents({'groupId': {'$ne': None}})
        total_projects = project_col.count_documents({})
        
        return jsonify({
            'status': 'online',
            'activeGroups': active_groups,
            'totalProjects': total_projects,
            'uptime': 'Running',
            'lastUpdate': datetime.now().isoformat()
        })
    except Exception as e:
        print(f"Error getting bot status: {e}")
        return jsonify({
            'status': 'error',
            'error': str(e)
        })

def get_activity_feed():
    """Get recent activity feed"""
    try:
        # Get recent mutes
        recent_mutes = list(mutes_col.find().sort('_id', -1).limit(5))
        
        # Get recent warnings
        recent_warnings = list(warnings_col.find().sort('_id', -1).limit(5))
        
        activities = []
        
        for mute in recent_mutes:
            activities.append({
                'type': 'mute',
                'userId': mute.get('user_id'),
                'timestamp': mute.get('until', datetime.now()).isoformat(),
                'description': 'User muted'
            })
        
        for warning in recent_warnings:
            activities.append({
                'type': 'warning',
                'userId': warning.get('user_id'),
                'count': warning.get('count', 1),
                'description': 'User warned'
            })
        
        # Sort by timestamp
        activities.sort(key=lambda x: x.get('timestamp', ''), reverse=True)
        
        return jsonify({
            'success': True,
            'activities': activities[:10]
        })
    except Exception as e:
        print(f"Error getting activity feed: {e}")
        return jsonify({
            'success': False,
            'activities': []
        })
