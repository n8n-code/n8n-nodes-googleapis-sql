import type { INodeProperties } from 'n8n-workflow';

export const flagsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Flags"
					]
				}
			},
			"options": [
				{
					"name": "SQL Flags List",
					"value": "SQL Flags List",
					"action": "SQL Flags List",
					"description": "Lists all available database flags for Cloud SQL instances.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/flags"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /sql/v1beta4/flags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Flags"
					],
					"operation": [
						"SQL Flags List"
					]
				}
			}
		},
		{
			"displayName": "Database Version",
			"name": "databaseVersion",
			"description": "Database type and version you want to retrieve flags for. By default, this method returns flags for all database types and versions.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "databaseVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Flags"
					],
					"operation": [
						"SQL Flags List"
					]
				}
			}
		},
];
