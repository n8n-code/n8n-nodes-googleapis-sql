import type { INodeProperties } from 'n8n-workflow';

export const tiersDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Tiers"
					]
				}
			},
			"options": [
				{
					"name": "SQL Tiers List",
					"value": "SQL Tiers List",
					"action": "SQL Tiers List",
					"description": "Lists all available machine types (tiers) for Cloud SQL, for example, `db-custom-1-3840`. For related information, see [Pricing](/sql/pricing).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/tiers"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/tiers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tiers"
					],
					"operation": [
						"SQL Tiers List"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the project for which to list tiers.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tiers"
					],
					"operation": [
						"SQL Tiers List"
					]
				}
			}
		},
];
