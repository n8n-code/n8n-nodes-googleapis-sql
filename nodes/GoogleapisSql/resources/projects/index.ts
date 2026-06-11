import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "SQL Projects Instances Get Disk Shrink Config",
					"value": "SQL Projects Instances Get Disk Shrink Config",
					"action": "SQL Projects Instances Get Disk Shrink Config",
					"description": "Get Disk Shrink Config for a given instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/getDiskShrinkConfig"
						}
					}
				},
				{
					"name": "SQL Projects Instances Perform Disk Shrink",
					"value": "SQL Projects Instances Perform Disk Shrink",
					"action": "SQL Projects Instances Perform Disk Shrink",
					"description": "Perform Disk Shrink on primary instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/performDiskShrink"
						}
					}
				},
				{
					"name": "SQL Projects Instances Reschedule Maintenance",
					"value": "SQL Projects Instances Reschedule Maintenance",
					"action": "SQL Projects Instances Reschedule Maintenance",
					"description": "Reschedules the maintenance on the given instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/rescheduleMaintenance"
						}
					}
				},
				{
					"name": "SQL Projects Instances Reset Replica Size",
					"value": "SQL Projects Instances Reset Replica Size",
					"action": "SQL Projects Instances Reset Replica Size",
					"description": "Reset Replica Size to primary instance disk size.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/resetReplicaSize"
						}
					}
				},
				{
					"name": "SQL Projects Instances Start External Sync",
					"value": "SQL Projects Instances Start External Sync",
					"action": "SQL Projects Instances Start External Sync",
					"description": "Start External primary instance migration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/startExternalSync"
						}
					}
				},
				{
					"name": "SQL Projects Instances Verify External Sync Settings",
					"value": "SQL Projects Instances Verify External Sync Settings",
					"action": "SQL Projects Instances Verify External Sync Settings",
					"description": "Verify External primary instance external sync settings.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/verifyExternalSyncSettings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}/getDiskShrinkConfig",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Get Disk Shrink Config"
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
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Get Disk Shrink Config"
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
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Get Disk Shrink Config"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/performDiskShrink",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Perform Disk Shrink"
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
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Perform Disk Shrink"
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
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Perform Disk Shrink"
					]
				}
			}
		},
		{
			"displayName": "Target Size Gb",
			"name": "targetSizeGb",
			"type": "string",
			"default": "",
			"description": "The target disk shrink size in GigaBytes.",
			"routing": {
				"send": {
					"property": "targetSizeGb",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Perform Disk Shrink"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/rescheduleMaintenance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Reschedule Maintenance"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "ID of the project that contains the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Reschedule Maintenance"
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
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Reschedule Maintenance"
					]
				}
			}
		},
		{
			"displayName": "Reschedule",
			"name": "reschedule",
			"type": "json",
			"default": "{}",
			"description": "Required. The type of the reschedule the user wants.",
			"routing": {
				"send": {
					"property": "reschedule",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Reschedule Maintenance"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/resetReplicaSize",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Reset Replica Size"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "ID of the project that contains the read replica.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Reset Replica Size"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Cloud SQL read replica instance name.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Reset Replica Size"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/startExternalSync",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Start External Sync"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "ID of the project that contains the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Start External Sync"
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
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Start External Sync"
					]
				}
			}
		},
		{
			"displayName": "Mysql Sync Config",
			"name": "mysqlSyncConfig",
			"type": "json",
			"default": "{\n  \"initialSyncFlags\": [\n    {}\n  ]\n}",
			"description": "MySQL-specific external server sync settings.",
			"routing": {
				"send": {
					"property": "mysqlSyncConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Start External Sync"
					]
				}
			}
		},
		{
			"displayName": "Skip Verification",
			"name": "skipVerification",
			"type": "boolean",
			"default": true,
			"description": "Whether to skip the verification step (VESS).",
			"routing": {
				"send": {
					"property": "skipVerification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Start External Sync"
					]
				}
			}
		},
		{
			"displayName": "Sync Mode",
			"name": "syncMode",
			"type": "options",
			"default": "EXTERNAL_SYNC_MODE_UNSPECIFIED",
			"description": "External sync mode.",
			"options": [
				{
					"name": "EXTERNAL SYNC MODE UNSPECIFIED",
					"value": "EXTERNAL_SYNC_MODE_UNSPECIFIED"
				},
				{
					"name": "ONLINE",
					"value": "ONLINE"
				},
				{
					"name": "OFFLINE",
					"value": "OFFLINE"
				}
			],
			"routing": {
				"send": {
					"property": "syncMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Start External Sync"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/verifyExternalSyncSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Verify External Sync Settings"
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
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Verify External Sync Settings"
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
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Verify External Sync Settings"
					]
				}
			}
		},
		{
			"displayName": "Mysql Sync Config",
			"name": "mysqlSyncConfig",
			"type": "json",
			"default": "{\n  \"initialSyncFlags\": [\n    {}\n  ]\n}",
			"description": "MySQL-specific external server sync settings.",
			"routing": {
				"send": {
					"property": "mysqlSyncConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Verify External Sync Settings"
					]
				}
			}
		},
		{
			"displayName": "Sync Mode",
			"name": "syncMode",
			"type": "options",
			"default": "EXTERNAL_SYNC_MODE_UNSPECIFIED",
			"description": "External sync mode",
			"options": [
				{
					"name": "EXTERNAL SYNC MODE UNSPECIFIED",
					"value": "EXTERNAL_SYNC_MODE_UNSPECIFIED"
				},
				{
					"name": "ONLINE",
					"value": "ONLINE"
				},
				{
					"name": "OFFLINE",
					"value": "OFFLINE"
				}
			],
			"routing": {
				"send": {
					"property": "syncMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Verify External Sync Settings"
					]
				}
			}
		},
		{
			"displayName": "Verify Connection Only",
			"name": "verifyConnectionOnly",
			"type": "boolean",
			"default": true,
			"description": "Flag to enable verifying connection only",
			"routing": {
				"send": {
					"property": "verifyConnectionOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Verify External Sync Settings"
					]
				}
			}
		},
		{
			"displayName": "Verify Replication Only",
			"name": "verifyReplicationOnly",
			"type": "boolean",
			"default": true,
			"description": "Optional. Flag to verify settings required by replication setup only",
			"routing": {
				"send": {
					"property": "verifyReplicationOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"SQL Projects Instances Verify External Sync Settings"
					]
				}
			}
		},
];
