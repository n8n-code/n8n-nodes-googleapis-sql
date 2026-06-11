import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { backupRunsDescription } from './resources/backup-runs';
import { connectDescription } from './resources/connect';
import { databasesDescription } from './resources/databases';
import { flagsDescription } from './resources/flags';
import { instancesDescription } from './resources/instances';
import { operationsDescription } from './resources/operations';
import { projectsDescription } from './resources/projects';
import { sslCertsDescription } from './resources/ssl-certs';
import { tiersDescription } from './resources/tiers';
import { usersDescription } from './resources/users';

export class GoogleapisSql implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis SQL',
		name: 'N8nDevGoogleapisSql',
		icon: { light: 'file:./googleapis-sql.png', dark: 'file:./googleapis-sql.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'API for Cloud SQL instance management',
		defaults: { name: 'Googleapis SQL' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisSqlApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Backup Runs",
					"value": "Backup Runs",
					"description": ""
				},
				{
					"name": "Connect",
					"value": "Connect",
					"description": ""
				},
				{
					"name": "Databases",
					"value": "Databases",
					"description": ""
				},
				{
					"name": "Flags",
					"value": "Flags",
					"description": ""
				},
				{
					"name": "Instances",
					"value": "Instances",
					"description": ""
				},
				{
					"name": "Operations",
					"value": "Operations",
					"description": ""
				},
				{
					"name": "Projects",
					"value": "Projects",
					"description": ""
				},
				{
					"name": "SSL Certs",
					"value": "SSL Certs",
					"description": ""
				},
				{
					"name": "Tiers",
					"value": "Tiers",
					"description": ""
				},
				{
					"name": "Users",
					"value": "Users",
					"description": ""
				}
			],
			"default": ""
		},
		...backupRunsDescription,
		...connectDescription,
		...databasesDescription,
		...flagsDescription,
		...instancesDescription,
		...operationsDescription,
		...projectsDescription,
		...sslCertsDescription,
		...tiersDescription,
		...usersDescription
		],
	};
}
