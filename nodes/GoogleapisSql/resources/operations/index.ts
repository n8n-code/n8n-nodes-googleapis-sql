import type { INodeProperties } from 'n8n-workflow';

export const operationsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Operations"
					]
				}
			},
			"options": [
				{
					"name": "SQL Operations List",
					"value": "SQL Operations List",
					"action": "SQL Operations List",
					"description": "Lists all instance operations that have been performed on the given Cloud SQL instance in the reverse chronological order of the start time.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/operations"
						}
					}
				},
				{
					"name": "SQL Operations Get",
					"value": "SQL Operations Get",
					"action": "SQL Operations Get",
					"description": "Retrieves an instance operation that has been performed on an instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/operations/{{$parameter[\"operation\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/operations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Operations"
					],
					"operation": [
						"SQL Operations List"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the project that contains the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Operations"
					],
					"operation": [
						"SQL Operations List"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"description": "Cloud SQL instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "instance",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Operations"
					],
					"operation": [
						"SQL Operations List"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Maximum number of operations per response.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Operations"
					],
					"operation": [
						"SQL Operations List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "A previously-returned page token representing part of the larger set of results to view.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Operations"
					],
					"operation": [
						"SQL Operations List"
					]
				}
			}
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/operations/{operation}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Operations"
					],
					"operation": [
						"SQL Operations Get"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the project that contains the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Operations"
					],
					"operation": [
						"SQL Operations Get"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "operation",
			"required": true,
			"description": "Instance operation ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Operations"
					],
					"operation": [
						"SQL Operations Get"
					]
				}
			}
		},
];
