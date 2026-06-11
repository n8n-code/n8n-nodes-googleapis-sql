import type { INodeProperties } from 'n8n-workflow';

export const backupRunsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					]
				}
			},
			"options": [
				{
					"name": "SQL Backup Runs List",
					"value": "SQL Backup Runs List",
					"action": "SQL Backup Runs List",
					"description": "Lists all backup runs associated with the project or a given instance and configuration in the reverse chronological order of the backup initiation time.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/backupRuns"
						}
					}
				},
				{
					"name": "SQL Backup Runs Insert",
					"value": "SQL Backup Runs Insert",
					"action": "SQL Backup Runs Insert",
					"description": "Creates a new backup run on demand.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/backupRuns"
						}
					}
				},
				{
					"name": "SQL Backup Runs Delete",
					"value": "SQL Backup Runs Delete",
					"action": "SQL Backup Runs Delete",
					"description": "Deletes the backup taken by a backup run.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/backupRuns/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "SQL Backup Runs Get",
					"value": "SQL Backup Runs Get",
					"action": "SQL Backup Runs Get",
					"description": "Retrieves a resource containing information about a backup run.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/backupRuns/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}/backupRuns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs List"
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
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs List"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Cloud SQL instance ID, or \"-\" for all instances. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs List"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "Maximum number of backup runs per response.",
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
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs List"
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
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs List"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/backupRuns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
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
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Cloud SQL instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Backup Kind",
			"name": "backupKind",
			"type": "options",
			"default": "SQL_BACKUP_KIND_UNSPECIFIED",
			"description": "Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.",
			"options": [
				{
					"name": "SQL BACKUP KIND UNSPECIFIED",
					"value": "SQL_BACKUP_KIND_UNSPECIFIED"
				},
				{
					"name": "SNAPSHOT",
					"value": "SNAPSHOT"
				},
				{
					"name": "PHYSICAL",
					"value": "PHYSICAL"
				}
			],
			"routing": {
				"send": {
					"property": "backupKind",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of this run, only applicable to on-demand backups.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Disk Encryption Configuration",
			"name": "diskEncryptionConfiguration",
			"type": "json",
			"default": "{}",
			"description": "Disk encryption configuration for an instance.",
			"routing": {
				"send": {
					"property": "diskEncryptionConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Disk Encryption Status",
			"name": "diskEncryptionStatus",
			"type": "json",
			"default": "{}",
			"description": "Disk encryption status for an instance.",
			"routing": {
				"send": {
					"property": "diskEncryptionStatus",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Enqueued Time",
			"name": "enqueuedTime",
			"type": "string",
			"default": "",
			"description": "The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.",
			"routing": {
				"send": {
					"property": "enqueuedTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Error",
			"name": "error",
			"type": "json",
			"default": "{}",
			"description": "Database instance operation error.",
			"routing": {
				"send": {
					"property": "error",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "The identifier for this backup run. Unique only for a specific Cloud SQL instance.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"type": "string",
			"default": "",
			"description": "Name of the database instance.",
			"routing": {
				"send": {
					"property": "instance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "",
			"description": "This is always `sql#backupRun`.",
			"routing": {
				"send": {
					"property": "kind",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "location",
			"type": "string",
			"default": "",
			"description": "Location of the backups.",
			"routing": {
				"send": {
					"property": "location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Self Link",
			"name": "selfLink",
			"type": "string",
			"default": "",
			"description": "The URI of this resource.",
			"routing": {
				"send": {
					"property": "selfLink",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "SQL_BACKUP_RUN_STATUS_UNSPECIFIED",
			"description": "The status of this run.",
			"options": [
				{
					"name": "SQL BACKUP RUN STATUS UNSPECIFIED",
					"value": "SQL_BACKUP_RUN_STATUS_UNSPECIFIED"
				},
				{
					"name": "ENQUEUED",
					"value": "ENQUEUED"
				},
				{
					"name": "OVERDUE",
					"value": "OVERDUE"
				},
				{
					"name": "RUNNING",
					"value": "RUNNING"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "SUCCESSFUL",
					"value": "SUCCESSFUL"
				},
				{
					"name": "SKIPPED",
					"value": "SKIPPED"
				},
				{
					"name": "DELETION PENDING",
					"value": "DELETION_PENDING"
				},
				{
					"name": "DELETION FAILED",
					"value": "DELETION_FAILED"
				},
				{
					"name": "DELETED",
					"value": "DELETED"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Time Zone",
			"name": "timeZone",
			"type": "string",
			"default": "",
			"description": "Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.",
			"routing": {
				"send": {
					"property": "timeZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "SQL_BACKUP_RUN_TYPE_UNSPECIFIED",
			"description": "The type of this run; can be either \"AUTOMATED\" or \"ON_DEMAND\" or \"FINAL\". This field defaults to \"ON_DEMAND\" and is ignored, when specified for insert requests.",
			"options": [
				{
					"name": "SQL BACKUP RUN TYPE UNSPECIFIED",
					"value": "SQL_BACKUP_RUN_TYPE_UNSPECIFIED"
				},
				{
					"name": "AUTOMATED",
					"value": "AUTOMATED"
				},
				{
					"name": "ON DEMAND",
					"value": "ON_DEMAND"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "Window Start Time",
			"name": "windowStartTime",
			"type": "string",
			"default": "",
			"description": "The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.",
			"routing": {
				"send": {
					"property": "windowStartTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Insert"
					]
				}
			}
		},
		{
			"displayName": "DELETE /sql/v1beta4/projects/{project}/instances/{instance}/backupRuns/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Delete"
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
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Delete"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Cloud SQL instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Delete"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of the backup run to delete. To find a backup run ID, use the [list](https://cloud.google.com/sql/docs/mysql/admin-api/rest/v1beta4/backupRuns/list) method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}/backupRuns/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Get"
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
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Get"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Cloud SQL instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Get"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ID of this backup run.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Backup Runs"
					],
					"operation": [
						"SQL Backup Runs Get"
					]
				}
			}
		},
];
