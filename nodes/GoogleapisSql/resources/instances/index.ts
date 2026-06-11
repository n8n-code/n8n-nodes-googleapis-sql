import type { INodeProperties } from 'n8n-workflow';

export const instancesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					]
				}
			},
			"options": [
				{
					"name": "SQL Instances List",
					"value": "SQL Instances List",
					"action": "SQL Instances List",
					"description": "Lists instances under a given project.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances"
						}
					}
				},
				{
					"name": "SQL Instances Insert",
					"value": "SQL Instances Insert",
					"action": "SQL Instances Insert",
					"description": "Creates a new Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances"
						}
					}
				},
				{
					"name": "SQL Instances Delete",
					"value": "SQL Instances Delete",
					"action": "SQL Instances Delete",
					"description": "Deletes a Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}"
						}
					}
				},
				{
					"name": "SQL Instances Get",
					"value": "SQL Instances Get",
					"action": "SQL Instances Get",
					"description": "Retrieves a resource containing information about a Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}"
						}
					}
				},
				{
					"name": "SQL Instances Patch",
					"value": "SQL Instances Patch",
					"action": "SQL Instances Patch",
					"description": "Partially updates settings of a Cloud SQL instance by merging the request with the current configuration. This method supports patch semantics.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}"
						}
					}
				},
				{
					"name": "SQL Instances Update",
					"value": "SQL Instances Update",
					"action": "SQL Instances Update",
					"description": "Updates settings of a Cloud SQL instance. Using this operation might cause your instance to restart.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}"
						}
					}
				},
				{
					"name": "SQL Instances Add Server Ca",
					"value": "SQL Instances Add Server Ca",
					"action": "SQL Instances Add Server Ca",
					"description": "Add a new trusted Certificate Authority (CA) version for the specified instance. Required to prepare for a certificate rotation. If a CA version was previously added but never used in a certificate rotation, this operation replaces that version. There cannot be more than one CA version waiting to be rotated in.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/addServerCa"
						}
					}
				},
				{
					"name": "SQL Instances Clone",
					"value": "SQL Instances Clone",
					"action": "SQL Instances Clone",
					"description": "Creates a Cloud SQL instance as a clone of the source instance. Using this operation might cause your instance to restart.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/clone"
						}
					}
				},
				{
					"name": "SQL Instances Demote Master",
					"value": "SQL Instances Demote Master",
					"action": "SQL Instances Demote Master",
					"description": "Demotes the stand-alone instance to be a Cloud SQL read replica for an external database server.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/demoteMaster"
						}
					}
				},
				{
					"name": "SQL Instances Export",
					"value": "SQL Instances Export",
					"action": "SQL Instances Export",
					"description": "Exports data from a Cloud SQL instance to a Cloud Storage bucket as a SQL dump or CSV file.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/export"
						}
					}
				},
				{
					"name": "SQL Instances Failover",
					"value": "SQL Instances Failover",
					"action": "SQL Instances Failover",
					"description": "Initiates a manual failover of a high availability (HA) primary instance to a standby instance, which becomes the primary instance. Users are then rerouted to the new primary. For more information, see the [Overview of high availability](https://cloud.google.com/sql/docs/mysql/high-availability) page in the Cloud SQL documentation. If using Legacy HA (MySQL only), this causes the instance to failover to its failover replica instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/failover"
						}
					}
				},
				{
					"name": "SQL Instances Import",
					"value": "SQL Instances Import",
					"action": "SQL Instances Import",
					"description": "Imports data into a Cloud SQL instance from a SQL dump or CSV file in Cloud Storage.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/import"
						}
					}
				},
				{
					"name": "SQL Instances List Server Cas",
					"value": "SQL Instances List Server Cas",
					"action": "SQL Instances List Server Cas",
					"description": "Lists all of the trusted Certificate Authorities (CAs) for the specified instance. There can be up to three CAs listed: the CA that was used to sign the certificate that is currently in use, a CA that has been added but not yet used to sign a certificate, and a CA used to sign a certificate that has previously rotated out.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/listServerCas"
						}
					}
				},
				{
					"name": "SQL Instances Promote Replica",
					"value": "SQL Instances Promote Replica",
					"action": "SQL Instances Promote Replica",
					"description": "Promotes the read replica instance to be a stand-alone Cloud SQL instance. Using this operation might cause your instance to restart.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/promoteReplica"
						}
					}
				},
				{
					"name": "SQL Instances Reset SSL Config",
					"value": "SQL Instances Reset SSL Config",
					"action": "SQL Instances Reset SSL Config",
					"description": "Deletes all client certificates and generates a new server SSL certificate for the instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/resetSslConfig"
						}
					}
				},
				{
					"name": "SQL Instances Restart",
					"value": "SQL Instances Restart",
					"action": "SQL Instances Restart",
					"description": "Restarts a Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/restart"
						}
					}
				},
				{
					"name": "SQL Instances Restore Backup",
					"value": "SQL Instances Restore Backup",
					"action": "SQL Instances Restore Backup",
					"description": "Restores a backup of a Cloud SQL instance. Using this operation might cause your instance to restart.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/restoreBackup"
						}
					}
				},
				{
					"name": "SQL Instances Rotate Server Ca",
					"value": "SQL Instances Rotate Server Ca",
					"action": "SQL Instances Rotate Server Ca",
					"description": "Rotates the server certificate to one signed by the Certificate Authority (CA) version previously added with the addServerCA method.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/rotateServerCa"
						}
					}
				},
				{
					"name": "SQL Instances Start Replica",
					"value": "SQL Instances Start Replica",
					"action": "SQL Instances Start Replica",
					"description": "Starts the replication in the read replica instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/startReplica"
						}
					}
				},
				{
					"name": "SQL Instances Stop Replica",
					"value": "SQL Instances Stop Replica",
					"action": "SQL Instances Stop Replica",
					"description": "Stops the replication in the read replica instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/stopReplica"
						}
					}
				},
				{
					"name": "SQL Instances Truncate Log",
					"value": "SQL Instances Truncate Log",
					"action": "SQL Instances Truncate Log",
					"description": "Truncate MySQL general and slow query log tables MySQL only.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/truncateLog"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances List"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the project for which to list Cloud SQL instances.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "A filter expression that filters resources listed in the response. The expression is in the form of field:value. For example, 'instanceType:CLOUD_SQL_INSTANCE'. Fields can be nested as needed as per their JSON representation, such as 'settings.userLabels.auto_start:true'. Multiple filter queries are space-separated. For example. 'state:RUNNABLE instanceType:CLOUD_SQL_INSTANCE'. By default, each expression is an AND expression. However, you can include AND and OR expressions explicitly.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances List"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of instances to return. The service may return fewer than this value. If unspecified, at most 500 instances are returned. The maximum value is 1000; values above 1000 are coerced to 1000.",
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
						"Instances"
					],
					"operation": [
						"SQL Instances List"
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
						"Instances"
					],
					"operation": [
						"SQL Instances List"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the project to which the newly created Cloud SQL instances should belong.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Available Maintenance Versions",
			"name": "availableMaintenanceVersions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Output only. List all maintenance versions applicable on the instance",
			"routing": {
				"send": {
					"property": "availableMaintenanceVersions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Backend Type",
			"name": "backendType",
			"type": "options",
			"default": "SQL_BACKEND_TYPE_UNSPECIFIED",
			"description": "The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.",
			"options": [
				{
					"name": "SQL BACKEND TYPE UNSPECIFIED",
					"value": "SQL_BACKEND_TYPE_UNSPECIFIED"
				},
				{
					"name": "FIRST GEN",
					"value": "FIRST_GEN"
				},
				{
					"name": "SECOND GEN",
					"value": "SECOND_GEN"
				},
				{
					"name": "EXTERNAL",
					"value": "EXTERNAL"
				}
			],
			"routing": {
				"send": {
					"property": "backendType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Connection Name",
			"name": "connectionName",
			"type": "string",
			"default": "",
			"description": "Connection name of the Cloud SQL instance used in connection strings.",
			"routing": {
				"send": {
					"property": "connectionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Current Disk Size",
			"name": "currentDiskSize",
			"type": "string",
			"default": "",
			"description": "The current disk usage of the instance in bytes. This property has been deprecated. Use the \"cloudsql.googleapis.com/database/disk/bytes_used\" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.",
			"routing": {
				"send": {
					"property": "currentDiskSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Database Installed Version",
			"name": "databaseInstalledVersion",
			"type": "string",
			"default": "",
			"description": "Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.",
			"routing": {
				"send": {
					"property": "databaseInstalledVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Database Version",
			"name": "databaseVersion",
			"type": "options",
			"default": "SQL_DATABASE_VERSION_UNSPECIFIED",
			"description": "The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.",
			"options": [
				{
					"name": "SQL DATABASE VERSION UNSPECIFIED",
					"value": "SQL_DATABASE_VERSION_UNSPECIFIED"
				},
				{
					"name": "MYSQL 5 1",
					"value": "MYSQL_5_1"
				},
				{
					"name": "MYSQL 5 5",
					"value": "MYSQL_5_5"
				},
				{
					"name": "MYSQL 5 6",
					"value": "MYSQL_5_6"
				},
				{
					"name": "MYSQL 5 7",
					"value": "MYSQL_5_7"
				},
				{
					"name": "SQLSERVER 2017 STANDARD",
					"value": "SQLSERVER_2017_STANDARD"
				},
				{
					"name": "SQLSERVER 2017 ENTERPRISE",
					"value": "SQLSERVER_2017_ENTERPRISE"
				},
				{
					"name": "SQLSERVER 2017 EXPRESS",
					"value": "SQLSERVER_2017_EXPRESS"
				},
				{
					"name": "SQLSERVER 2017 WEB",
					"value": "SQLSERVER_2017_WEB"
				},
				{
					"name": "POSTGRES 9 6",
					"value": "POSTGRES_9_6"
				},
				{
					"name": "POSTGRES 10",
					"value": "POSTGRES_10"
				},
				{
					"name": "POSTGRES 11",
					"value": "POSTGRES_11"
				},
				{
					"name": "POSTGRES 12",
					"value": "POSTGRES_12"
				},
				{
					"name": "POSTGRES 13",
					"value": "POSTGRES_13"
				},
				{
					"name": "POSTGRES 14",
					"value": "POSTGRES_14"
				},
				{
					"name": "MYSQL 8 0",
					"value": "MYSQL_8_0"
				},
				{
					"name": "MYSQL 8 0 18",
					"value": "MYSQL_8_0_18"
				},
				{
					"name": "MYSQL 8 0 26",
					"value": "MYSQL_8_0_26"
				},
				{
					"name": "MYSQL 8 0 27",
					"value": "MYSQL_8_0_27"
				},
				{
					"name": "MYSQL 8 0 28",
					"value": "MYSQL_8_0_28"
				},
				{
					"name": "MYSQL 8 0 29",
					"value": "MYSQL_8_0_29"
				},
				{
					"name": "MYSQL 8 0 30",
					"value": "MYSQL_8_0_30"
				},
				{
					"name": "MYSQL 8 0 31",
					"value": "MYSQL_8_0_31"
				},
				{
					"name": "MYSQL 8 0 32",
					"value": "MYSQL_8_0_32"
				},
				{
					"name": "MYSQL 8 0 33",
					"value": "MYSQL_8_0_33"
				},
				{
					"name": "MYSQL 8 0 34",
					"value": "MYSQL_8_0_34"
				},
				{
					"name": "MYSQL 8 0 35",
					"value": "MYSQL_8_0_35"
				},
				{
					"name": "MYSQL 8 0 36",
					"value": "MYSQL_8_0_36"
				},
				{
					"name": "SQLSERVER 2019 STANDARD",
					"value": "SQLSERVER_2019_STANDARD"
				},
				{
					"name": "SQLSERVER 2019 ENTERPRISE",
					"value": "SQLSERVER_2019_ENTERPRISE"
				},
				{
					"name": "SQLSERVER 2019 EXPRESS",
					"value": "SQLSERVER_2019_EXPRESS"
				},
				{
					"name": "SQLSERVER 2019 WEB",
					"value": "SQLSERVER_2019_WEB"
				}
			],
			"routing": {
				"send": {
					"property": "databaseVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.",
			"routing": {
				"send": {
					"property": "etag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Failover Replica",
			"name": "failoverReplica",
			"type": "json",
			"default": "{}",
			"description": "The name and status of the failover replica.",
			"routing": {
				"send": {
					"property": "failoverReplica",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Gce Zone",
			"name": "gceZone",
			"type": "string",
			"default": "",
			"description": "The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.",
			"routing": {
				"send": {
					"property": "gceZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Instance Type",
			"name": "instanceType",
			"type": "options",
			"default": "SQL_INSTANCE_TYPE_UNSPECIFIED",
			"description": "The instance type.",
			"options": [
				{
					"name": "SQL INSTANCE TYPE UNSPECIFIED",
					"value": "SQL_INSTANCE_TYPE_UNSPECIFIED"
				},
				{
					"name": "CLOUD SQL INSTANCE",
					"value": "CLOUD_SQL_INSTANCE"
				},
				{
					"name": "ON PREMISES INSTANCE",
					"value": "ON_PREMISES_INSTANCE"
				},
				{
					"name": "READ REPLICA INSTANCE",
					"value": "READ_REPLICA_INSTANCE"
				}
			],
			"routing": {
				"send": {
					"property": "instanceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Ip Addresses",
			"name": "ipAddresses",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The assigned IP addresses for the instance.",
			"routing": {
				"send": {
					"property": "ipAddresses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Ipv 6 Address",
			"name": "ipv6Address",
			"type": "string",
			"default": "",
			"description": "The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.",
			"routing": {
				"send": {
					"property": "ipv6Address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "",
			"description": "This is always `sql#instance`.",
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
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Maintenance Version",
			"name": "maintenanceVersion",
			"type": "string",
			"default": "",
			"description": "The current software version on the instance.",
			"routing": {
				"send": {
					"property": "maintenanceVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Master Instance Name",
			"name": "masterInstanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance which will act as primary in the replication setup.",
			"routing": {
				"send": {
					"property": "masterInstanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Max Disk Size",
			"name": "maxDiskSize",
			"type": "string",
			"default": "",
			"description": "The maximum disk size of the instance in bytes.",
			"routing": {
				"send": {
					"property": "maxDiskSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Name of the Cloud SQL instance. This does not include the project ID.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "On Premises Configuration",
			"name": "onPremisesConfiguration",
			"type": "json",
			"default": "{\n  \"sourceInstance\": {}\n}",
			"description": "On-premises instance configuration.",
			"routing": {
				"send": {
					"property": "onPremisesConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Out Of Disk Report",
			"name": "outOfDiskReport",
			"type": "json",
			"default": "{}",
			"description": "This message wraps up the information written by out-of-disk detection job.",
			"routing": {
				"send": {
					"property": "outOfDiskReport",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The project ID of the project containing the Cloud SQL instance. The Google apps domain is prefixed if applicable.",
			"routing": {
				"send": {
					"property": "project",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Region",
			"name": "region",
			"type": "string",
			"default": "",
			"description": "The geographical region. Can be: * `us-central` (`FIRST_GEN` instances only) * `us-central1` (`SECOND_GEN` instances only) * `asia-east1` or `europe-west1`. Defaults to `us-central` or `us-central1` depending on the instance type. The region cannot be changed after instance creation.",
			"routing": {
				"send": {
					"property": "region",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Replica Configuration",
			"name": "replicaConfiguration",
			"type": "json",
			"default": "{\n  \"mysqlReplicaConfiguration\": {}\n}",
			"description": "Read-replica configuration for connecting to the primary instance.",
			"routing": {
				"send": {
					"property": "replicaConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Replica Names",
			"name": "replicaNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The replicas of the instance.",
			"routing": {
				"send": {
					"property": "replicaNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Root Password",
			"name": "rootPassword",
			"type": "string",
			"default": "",
			"description": "Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.",
			"routing": {
				"send": {
					"property": "rootPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Satisfies Pzs",
			"name": "satisfiesPzs",
			"type": "boolean",
			"default": true,
			"description": "The status indicating if instance satisfiesPzs. Reserved for future use.",
			"routing": {
				"send": {
					"property": "satisfiesPzs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Scheduled Maintenance",
			"name": "scheduledMaintenance",
			"type": "json",
			"default": "{}",
			"description": "Any scheduled maintenance for this instance.",
			"routing": {
				"send": {
					"property": "scheduledMaintenance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Secondary Gce Zone",
			"name": "secondaryGceZone",
			"type": "string",
			"default": "",
			"description": "The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.",
			"routing": {
				"send": {
					"property": "secondaryGceZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Server Ca Cert",
			"name": "serverCaCert",
			"type": "json",
			"default": "{}",
			"description": "SslCerts Resource",
			"routing": {
				"send": {
					"property": "serverCaCert",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Service Account Email Address",
			"name": "serviceAccountEmailAddress",
			"type": "string",
			"default": "",
			"description": "The service account email address assigned to the instance. \\This property is read-only.",
			"routing": {
				"send": {
					"property": "serviceAccountEmailAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"activeDirectoryConfig\": {},\n  \"advancedMachineFeatures\": {},\n  \"authorizedGaeApplications\": [\n    null\n  ],\n  \"backupConfiguration\": {\n    \"backupRetentionSettings\": {}\n  },\n  \"databaseFlags\": [\n    {}\n  ],\n  \"denyMaintenancePeriods\": [\n    {}\n  ],\n  \"insightsConfig\": {},\n  \"ipConfiguration\": {\n    \"authorizedNetworks\": [\n      {}\n    ]\n  },\n  \"locationPreference\": {},\n  \"maintenanceWindow\": {},\n  \"passwordValidationPolicy\": {},\n  \"sqlServerAuditConfig\": {}\n}",
			"description": "Database instance settings.",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "SQL_INSTANCE_STATE_UNSPECIFIED",
			"description": "The current serving state of the Cloud SQL instance.",
			"options": [
				{
					"name": "SQL INSTANCE STATE UNSPECIFIED",
					"value": "SQL_INSTANCE_STATE_UNSPECIFIED"
				},
				{
					"name": "RUNNABLE",
					"value": "RUNNABLE"
				},
				{
					"name": "SUSPENDED",
					"value": "SUSPENDED"
				},
				{
					"name": "PENDING DELETE",
					"value": "PENDING_DELETE"
				},
				{
					"name": "PENDING CREATE",
					"value": "PENDING_CREATE"
				},
				{
					"name": "MAINTENANCE",
					"value": "MAINTENANCE"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "ONLINE MAINTENANCE",
					"value": "ONLINE_MAINTENANCE"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "Suspension Reason",
			"name": "suspensionReason",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "If the instance state is SUSPENDED, the reason for the suspension.",
			"routing": {
				"send": {
					"property": "suspensionReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Insert"
					]
				}
			}
		},
		{
			"displayName": "DELETE /sql/v1beta4/projects/{project}/instances/{instance}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Delete"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the project that contains the instance to be deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Delete"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Get"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Get"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Database instance ID. This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /sql/v1beta4/projects/{project}/instances/{instance}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Available Maintenance Versions",
			"name": "availableMaintenanceVersions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Output only. List all maintenance versions applicable on the instance",
			"routing": {
				"send": {
					"property": "availableMaintenanceVersions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Backend Type",
			"name": "backendType",
			"type": "options",
			"default": "SQL_BACKEND_TYPE_UNSPECIFIED",
			"description": "The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.",
			"options": [
				{
					"name": "SQL BACKEND TYPE UNSPECIFIED",
					"value": "SQL_BACKEND_TYPE_UNSPECIFIED"
				},
				{
					"name": "FIRST GEN",
					"value": "FIRST_GEN"
				},
				{
					"name": "SECOND GEN",
					"value": "SECOND_GEN"
				},
				{
					"name": "EXTERNAL",
					"value": "EXTERNAL"
				}
			],
			"routing": {
				"send": {
					"property": "backendType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Connection Name",
			"name": "connectionName",
			"type": "string",
			"default": "",
			"description": "Connection name of the Cloud SQL instance used in connection strings.",
			"routing": {
				"send": {
					"property": "connectionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Current Disk Size",
			"name": "currentDiskSize",
			"type": "string",
			"default": "",
			"description": "The current disk usage of the instance in bytes. This property has been deprecated. Use the \"cloudsql.googleapis.com/database/disk/bytes_used\" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.",
			"routing": {
				"send": {
					"property": "currentDiskSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Database Installed Version",
			"name": "databaseInstalledVersion",
			"type": "string",
			"default": "",
			"description": "Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.",
			"routing": {
				"send": {
					"property": "databaseInstalledVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Database Version",
			"name": "databaseVersion",
			"type": "options",
			"default": "SQL_DATABASE_VERSION_UNSPECIFIED",
			"description": "The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.",
			"options": [
				{
					"name": "SQL DATABASE VERSION UNSPECIFIED",
					"value": "SQL_DATABASE_VERSION_UNSPECIFIED"
				},
				{
					"name": "MYSQL 5 1",
					"value": "MYSQL_5_1"
				},
				{
					"name": "MYSQL 5 5",
					"value": "MYSQL_5_5"
				},
				{
					"name": "MYSQL 5 6",
					"value": "MYSQL_5_6"
				},
				{
					"name": "MYSQL 5 7",
					"value": "MYSQL_5_7"
				},
				{
					"name": "SQLSERVER 2017 STANDARD",
					"value": "SQLSERVER_2017_STANDARD"
				},
				{
					"name": "SQLSERVER 2017 ENTERPRISE",
					"value": "SQLSERVER_2017_ENTERPRISE"
				},
				{
					"name": "SQLSERVER 2017 EXPRESS",
					"value": "SQLSERVER_2017_EXPRESS"
				},
				{
					"name": "SQLSERVER 2017 WEB",
					"value": "SQLSERVER_2017_WEB"
				},
				{
					"name": "POSTGRES 9 6",
					"value": "POSTGRES_9_6"
				},
				{
					"name": "POSTGRES 10",
					"value": "POSTGRES_10"
				},
				{
					"name": "POSTGRES 11",
					"value": "POSTGRES_11"
				},
				{
					"name": "POSTGRES 12",
					"value": "POSTGRES_12"
				},
				{
					"name": "POSTGRES 13",
					"value": "POSTGRES_13"
				},
				{
					"name": "POSTGRES 14",
					"value": "POSTGRES_14"
				},
				{
					"name": "MYSQL 8 0",
					"value": "MYSQL_8_0"
				},
				{
					"name": "MYSQL 8 0 18",
					"value": "MYSQL_8_0_18"
				},
				{
					"name": "MYSQL 8 0 26",
					"value": "MYSQL_8_0_26"
				},
				{
					"name": "MYSQL 8 0 27",
					"value": "MYSQL_8_0_27"
				},
				{
					"name": "MYSQL 8 0 28",
					"value": "MYSQL_8_0_28"
				},
				{
					"name": "MYSQL 8 0 29",
					"value": "MYSQL_8_0_29"
				},
				{
					"name": "MYSQL 8 0 30",
					"value": "MYSQL_8_0_30"
				},
				{
					"name": "MYSQL 8 0 31",
					"value": "MYSQL_8_0_31"
				},
				{
					"name": "MYSQL 8 0 32",
					"value": "MYSQL_8_0_32"
				},
				{
					"name": "MYSQL 8 0 33",
					"value": "MYSQL_8_0_33"
				},
				{
					"name": "MYSQL 8 0 34",
					"value": "MYSQL_8_0_34"
				},
				{
					"name": "MYSQL 8 0 35",
					"value": "MYSQL_8_0_35"
				},
				{
					"name": "MYSQL 8 0 36",
					"value": "MYSQL_8_0_36"
				},
				{
					"name": "SQLSERVER 2019 STANDARD",
					"value": "SQLSERVER_2019_STANDARD"
				},
				{
					"name": "SQLSERVER 2019 ENTERPRISE",
					"value": "SQLSERVER_2019_ENTERPRISE"
				},
				{
					"name": "SQLSERVER 2019 EXPRESS",
					"value": "SQLSERVER_2019_EXPRESS"
				},
				{
					"name": "SQLSERVER 2019 WEB",
					"value": "SQLSERVER_2019_WEB"
				}
			],
			"routing": {
				"send": {
					"property": "databaseVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.",
			"routing": {
				"send": {
					"property": "etag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Failover Replica",
			"name": "failoverReplica",
			"type": "json",
			"default": "{}",
			"description": "The name and status of the failover replica.",
			"routing": {
				"send": {
					"property": "failoverReplica",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Gce Zone",
			"name": "gceZone",
			"type": "string",
			"default": "",
			"description": "The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.",
			"routing": {
				"send": {
					"property": "gceZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Instance Type",
			"name": "instanceType",
			"type": "options",
			"default": "SQL_INSTANCE_TYPE_UNSPECIFIED",
			"description": "The instance type.",
			"options": [
				{
					"name": "SQL INSTANCE TYPE UNSPECIFIED",
					"value": "SQL_INSTANCE_TYPE_UNSPECIFIED"
				},
				{
					"name": "CLOUD SQL INSTANCE",
					"value": "CLOUD_SQL_INSTANCE"
				},
				{
					"name": "ON PREMISES INSTANCE",
					"value": "ON_PREMISES_INSTANCE"
				},
				{
					"name": "READ REPLICA INSTANCE",
					"value": "READ_REPLICA_INSTANCE"
				}
			],
			"routing": {
				"send": {
					"property": "instanceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Ip Addresses",
			"name": "ipAddresses",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The assigned IP addresses for the instance.",
			"routing": {
				"send": {
					"property": "ipAddresses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Ipv 6 Address",
			"name": "ipv6Address",
			"type": "string",
			"default": "",
			"description": "The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.",
			"routing": {
				"send": {
					"property": "ipv6Address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "",
			"description": "This is always `sql#instance`.",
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
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Maintenance Version",
			"name": "maintenanceVersion",
			"type": "string",
			"default": "",
			"description": "The current software version on the instance.",
			"routing": {
				"send": {
					"property": "maintenanceVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Master Instance Name",
			"name": "masterInstanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance which will act as primary in the replication setup.",
			"routing": {
				"send": {
					"property": "masterInstanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Max Disk Size",
			"name": "maxDiskSize",
			"type": "string",
			"default": "",
			"description": "The maximum disk size of the instance in bytes.",
			"routing": {
				"send": {
					"property": "maxDiskSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Name of the Cloud SQL instance. This does not include the project ID.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "On Premises Configuration",
			"name": "onPremisesConfiguration",
			"type": "json",
			"default": "{\n  \"sourceInstance\": {}\n}",
			"description": "On-premises instance configuration.",
			"routing": {
				"send": {
					"property": "onPremisesConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Out Of Disk Report",
			"name": "outOfDiskReport",
			"type": "json",
			"default": "{}",
			"description": "This message wraps up the information written by out-of-disk detection job.",
			"routing": {
				"send": {
					"property": "outOfDiskReport",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The project ID of the project containing the Cloud SQL instance. The Google apps domain is prefixed if applicable.",
			"routing": {
				"send": {
					"property": "project",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Region",
			"name": "region",
			"type": "string",
			"default": "",
			"description": "The geographical region. Can be: * `us-central` (`FIRST_GEN` instances only) * `us-central1` (`SECOND_GEN` instances only) * `asia-east1` or `europe-west1`. Defaults to `us-central` or `us-central1` depending on the instance type. The region cannot be changed after instance creation.",
			"routing": {
				"send": {
					"property": "region",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Replica Configuration",
			"name": "replicaConfiguration",
			"type": "json",
			"default": "{\n  \"mysqlReplicaConfiguration\": {}\n}",
			"description": "Read-replica configuration for connecting to the primary instance.",
			"routing": {
				"send": {
					"property": "replicaConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Replica Names",
			"name": "replicaNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The replicas of the instance.",
			"routing": {
				"send": {
					"property": "replicaNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Root Password",
			"name": "rootPassword",
			"type": "string",
			"default": "",
			"description": "Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.",
			"routing": {
				"send": {
					"property": "rootPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Satisfies Pzs",
			"name": "satisfiesPzs",
			"type": "boolean",
			"default": true,
			"description": "The status indicating if instance satisfiesPzs. Reserved for future use.",
			"routing": {
				"send": {
					"property": "satisfiesPzs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Scheduled Maintenance",
			"name": "scheduledMaintenance",
			"type": "json",
			"default": "{}",
			"description": "Any scheduled maintenance for this instance.",
			"routing": {
				"send": {
					"property": "scheduledMaintenance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Secondary Gce Zone",
			"name": "secondaryGceZone",
			"type": "string",
			"default": "",
			"description": "The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.",
			"routing": {
				"send": {
					"property": "secondaryGceZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Server Ca Cert",
			"name": "serverCaCert",
			"type": "json",
			"default": "{}",
			"description": "SslCerts Resource",
			"routing": {
				"send": {
					"property": "serverCaCert",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Service Account Email Address",
			"name": "serviceAccountEmailAddress",
			"type": "string",
			"default": "",
			"description": "The service account email address assigned to the instance. \\This property is read-only.",
			"routing": {
				"send": {
					"property": "serviceAccountEmailAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"activeDirectoryConfig\": {},\n  \"advancedMachineFeatures\": {},\n  \"authorizedGaeApplications\": [\n    null\n  ],\n  \"backupConfiguration\": {\n    \"backupRetentionSettings\": {}\n  },\n  \"databaseFlags\": [\n    {}\n  ],\n  \"denyMaintenancePeriods\": [\n    {}\n  ],\n  \"insightsConfig\": {},\n  \"ipConfiguration\": {\n    \"authorizedNetworks\": [\n      {}\n    ]\n  },\n  \"locationPreference\": {},\n  \"maintenanceWindow\": {},\n  \"passwordValidationPolicy\": {},\n  \"sqlServerAuditConfig\": {}\n}",
			"description": "Database instance settings.",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "SQL_INSTANCE_STATE_UNSPECIFIED",
			"description": "The current serving state of the Cloud SQL instance.",
			"options": [
				{
					"name": "SQL INSTANCE STATE UNSPECIFIED",
					"value": "SQL_INSTANCE_STATE_UNSPECIFIED"
				},
				{
					"name": "RUNNABLE",
					"value": "RUNNABLE"
				},
				{
					"name": "SUSPENDED",
					"value": "SUSPENDED"
				},
				{
					"name": "PENDING DELETE",
					"value": "PENDING_DELETE"
				},
				{
					"name": "PENDING CREATE",
					"value": "PENDING_CREATE"
				},
				{
					"name": "MAINTENANCE",
					"value": "MAINTENANCE"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "ONLINE MAINTENANCE",
					"value": "ONLINE_MAINTENANCE"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "Suspension Reason",
			"name": "suspensionReason",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "If the instance state is SUSPENDED, the reason for the suspension.",
			"routing": {
				"send": {
					"property": "suspensionReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Patch"
					]
				}
			}
		},
		{
			"displayName": "PUT /sql/v1beta4/projects/{project}/instances/{instance}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Available Maintenance Versions",
			"name": "availableMaintenanceVersions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Output only. List all maintenance versions applicable on the instance",
			"routing": {
				"send": {
					"property": "availableMaintenanceVersions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Backend Type",
			"name": "backendType",
			"type": "options",
			"default": "SQL_BACKEND_TYPE_UNSPECIFIED",
			"description": "The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.",
			"options": [
				{
					"name": "SQL BACKEND TYPE UNSPECIFIED",
					"value": "SQL_BACKEND_TYPE_UNSPECIFIED"
				},
				{
					"name": "FIRST GEN",
					"value": "FIRST_GEN"
				},
				{
					"name": "SECOND GEN",
					"value": "SECOND_GEN"
				},
				{
					"name": "EXTERNAL",
					"value": "EXTERNAL"
				}
			],
			"routing": {
				"send": {
					"property": "backendType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Connection Name",
			"name": "connectionName",
			"type": "string",
			"default": "",
			"description": "Connection name of the Cloud SQL instance used in connection strings.",
			"routing": {
				"send": {
					"property": "connectionName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Create Time",
			"name": "createTime",
			"type": "string",
			"default": "",
			"description": "Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.",
			"routing": {
				"send": {
					"property": "createTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Current Disk Size",
			"name": "currentDiskSize",
			"type": "string",
			"default": "",
			"description": "The current disk usage of the instance in bytes. This property has been deprecated. Use the \"cloudsql.googleapis.com/database/disk/bytes_used\" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.",
			"routing": {
				"send": {
					"property": "currentDiskSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Database Installed Version",
			"name": "databaseInstalledVersion",
			"type": "string",
			"default": "",
			"description": "Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.",
			"routing": {
				"send": {
					"property": "databaseInstalledVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Database Version",
			"name": "databaseVersion",
			"type": "options",
			"default": "SQL_DATABASE_VERSION_UNSPECIFIED",
			"description": "The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.",
			"options": [
				{
					"name": "SQL DATABASE VERSION UNSPECIFIED",
					"value": "SQL_DATABASE_VERSION_UNSPECIFIED"
				},
				{
					"name": "MYSQL 5 1",
					"value": "MYSQL_5_1"
				},
				{
					"name": "MYSQL 5 5",
					"value": "MYSQL_5_5"
				},
				{
					"name": "MYSQL 5 6",
					"value": "MYSQL_5_6"
				},
				{
					"name": "MYSQL 5 7",
					"value": "MYSQL_5_7"
				},
				{
					"name": "SQLSERVER 2017 STANDARD",
					"value": "SQLSERVER_2017_STANDARD"
				},
				{
					"name": "SQLSERVER 2017 ENTERPRISE",
					"value": "SQLSERVER_2017_ENTERPRISE"
				},
				{
					"name": "SQLSERVER 2017 EXPRESS",
					"value": "SQLSERVER_2017_EXPRESS"
				},
				{
					"name": "SQLSERVER 2017 WEB",
					"value": "SQLSERVER_2017_WEB"
				},
				{
					"name": "POSTGRES 9 6",
					"value": "POSTGRES_9_6"
				},
				{
					"name": "POSTGRES 10",
					"value": "POSTGRES_10"
				},
				{
					"name": "POSTGRES 11",
					"value": "POSTGRES_11"
				},
				{
					"name": "POSTGRES 12",
					"value": "POSTGRES_12"
				},
				{
					"name": "POSTGRES 13",
					"value": "POSTGRES_13"
				},
				{
					"name": "POSTGRES 14",
					"value": "POSTGRES_14"
				},
				{
					"name": "MYSQL 8 0",
					"value": "MYSQL_8_0"
				},
				{
					"name": "MYSQL 8 0 18",
					"value": "MYSQL_8_0_18"
				},
				{
					"name": "MYSQL 8 0 26",
					"value": "MYSQL_8_0_26"
				},
				{
					"name": "MYSQL 8 0 27",
					"value": "MYSQL_8_0_27"
				},
				{
					"name": "MYSQL 8 0 28",
					"value": "MYSQL_8_0_28"
				},
				{
					"name": "MYSQL 8 0 29",
					"value": "MYSQL_8_0_29"
				},
				{
					"name": "MYSQL 8 0 30",
					"value": "MYSQL_8_0_30"
				},
				{
					"name": "MYSQL 8 0 31",
					"value": "MYSQL_8_0_31"
				},
				{
					"name": "MYSQL 8 0 32",
					"value": "MYSQL_8_0_32"
				},
				{
					"name": "MYSQL 8 0 33",
					"value": "MYSQL_8_0_33"
				},
				{
					"name": "MYSQL 8 0 34",
					"value": "MYSQL_8_0_34"
				},
				{
					"name": "MYSQL 8 0 35",
					"value": "MYSQL_8_0_35"
				},
				{
					"name": "MYSQL 8 0 36",
					"value": "MYSQL_8_0_36"
				},
				{
					"name": "SQLSERVER 2019 STANDARD",
					"value": "SQLSERVER_2019_STANDARD"
				},
				{
					"name": "SQLSERVER 2019 ENTERPRISE",
					"value": "SQLSERVER_2019_ENTERPRISE"
				},
				{
					"name": "SQLSERVER 2019 EXPRESS",
					"value": "SQLSERVER_2019_EXPRESS"
				},
				{
					"name": "SQLSERVER 2019 WEB",
					"value": "SQLSERVER_2019_WEB"
				}
			],
			"routing": {
				"send": {
					"property": "databaseVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.",
			"routing": {
				"send": {
					"property": "etag",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Failover Replica",
			"name": "failoverReplica",
			"type": "json",
			"default": "{}",
			"description": "The name and status of the failover replica.",
			"routing": {
				"send": {
					"property": "failoverReplica",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Gce Zone",
			"name": "gceZone",
			"type": "string",
			"default": "",
			"description": "The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.",
			"routing": {
				"send": {
					"property": "gceZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Instance Type",
			"name": "instanceType",
			"type": "options",
			"default": "SQL_INSTANCE_TYPE_UNSPECIFIED",
			"description": "The instance type.",
			"options": [
				{
					"name": "SQL INSTANCE TYPE UNSPECIFIED",
					"value": "SQL_INSTANCE_TYPE_UNSPECIFIED"
				},
				{
					"name": "CLOUD SQL INSTANCE",
					"value": "CLOUD_SQL_INSTANCE"
				},
				{
					"name": "ON PREMISES INSTANCE",
					"value": "ON_PREMISES_INSTANCE"
				},
				{
					"name": "READ REPLICA INSTANCE",
					"value": "READ_REPLICA_INSTANCE"
				}
			],
			"routing": {
				"send": {
					"property": "instanceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Ip Addresses",
			"name": "ipAddresses",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The assigned IP addresses for the instance.",
			"routing": {
				"send": {
					"property": "ipAddresses",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Ipv 6 Address",
			"name": "ipv6Address",
			"type": "string",
			"default": "",
			"description": "The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.",
			"routing": {
				"send": {
					"property": "ipv6Address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "",
			"description": "This is always `sql#instance`.",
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
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Maintenance Version",
			"name": "maintenanceVersion",
			"type": "string",
			"default": "",
			"description": "The current software version on the instance.",
			"routing": {
				"send": {
					"property": "maintenanceVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Master Instance Name",
			"name": "masterInstanceName",
			"type": "string",
			"default": "",
			"description": "The name of the instance which will act as primary in the replication setup.",
			"routing": {
				"send": {
					"property": "masterInstanceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Max Disk Size",
			"name": "maxDiskSize",
			"type": "string",
			"default": "",
			"description": "The maximum disk size of the instance in bytes.",
			"routing": {
				"send": {
					"property": "maxDiskSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Name of the Cloud SQL instance. This does not include the project ID.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "On Premises Configuration",
			"name": "onPremisesConfiguration",
			"type": "json",
			"default": "{\n  \"sourceInstance\": {}\n}",
			"description": "On-premises instance configuration.",
			"routing": {
				"send": {
					"property": "onPremisesConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Out Of Disk Report",
			"name": "outOfDiskReport",
			"type": "json",
			"default": "{}",
			"description": "This message wraps up the information written by out-of-disk detection job.",
			"routing": {
				"send": {
					"property": "outOfDiskReport",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The project ID of the project containing the Cloud SQL instance. The Google apps domain is prefixed if applicable.",
			"routing": {
				"send": {
					"property": "project",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Region",
			"name": "region",
			"type": "string",
			"default": "",
			"description": "The geographical region. Can be: * `us-central` (`FIRST_GEN` instances only) * `us-central1` (`SECOND_GEN` instances only) * `asia-east1` or `europe-west1`. Defaults to `us-central` or `us-central1` depending on the instance type. The region cannot be changed after instance creation.",
			"routing": {
				"send": {
					"property": "region",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Replica Configuration",
			"name": "replicaConfiguration",
			"type": "json",
			"default": "{\n  \"mysqlReplicaConfiguration\": {}\n}",
			"description": "Read-replica configuration for connecting to the primary instance.",
			"routing": {
				"send": {
					"property": "replicaConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Replica Names",
			"name": "replicaNames",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The replicas of the instance.",
			"routing": {
				"send": {
					"property": "replicaNames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Root Password",
			"name": "rootPassword",
			"type": "string",
			"default": "",
			"description": "Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.",
			"routing": {
				"send": {
					"property": "rootPassword",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Satisfies Pzs",
			"name": "satisfiesPzs",
			"type": "boolean",
			"default": true,
			"description": "The status indicating if instance satisfiesPzs. Reserved for future use.",
			"routing": {
				"send": {
					"property": "satisfiesPzs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Scheduled Maintenance",
			"name": "scheduledMaintenance",
			"type": "json",
			"default": "{}",
			"description": "Any scheduled maintenance for this instance.",
			"routing": {
				"send": {
					"property": "scheduledMaintenance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Secondary Gce Zone",
			"name": "secondaryGceZone",
			"type": "string",
			"default": "",
			"description": "The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.",
			"routing": {
				"send": {
					"property": "secondaryGceZone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Server Ca Cert",
			"name": "serverCaCert",
			"type": "json",
			"default": "{}",
			"description": "SslCerts Resource",
			"routing": {
				"send": {
					"property": "serverCaCert",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Service Account Email Address",
			"name": "serviceAccountEmailAddress",
			"type": "string",
			"default": "",
			"description": "The service account email address assigned to the instance. \\This property is read-only.",
			"routing": {
				"send": {
					"property": "serviceAccountEmailAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"activeDirectoryConfig\": {},\n  \"advancedMachineFeatures\": {},\n  \"authorizedGaeApplications\": [\n    null\n  ],\n  \"backupConfiguration\": {\n    \"backupRetentionSettings\": {}\n  },\n  \"databaseFlags\": [\n    {}\n  ],\n  \"denyMaintenancePeriods\": [\n    {}\n  ],\n  \"insightsConfig\": {},\n  \"ipConfiguration\": {\n    \"authorizedNetworks\": [\n      {}\n    ]\n  },\n  \"locationPreference\": {},\n  \"maintenanceWindow\": {},\n  \"passwordValidationPolicy\": {},\n  \"sqlServerAuditConfig\": {}\n}",
			"description": "Database instance settings.",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "SQL_INSTANCE_STATE_UNSPECIFIED",
			"description": "The current serving state of the Cloud SQL instance.",
			"options": [
				{
					"name": "SQL INSTANCE STATE UNSPECIFIED",
					"value": "SQL_INSTANCE_STATE_UNSPECIFIED"
				},
				{
					"name": "RUNNABLE",
					"value": "RUNNABLE"
				},
				{
					"name": "SUSPENDED",
					"value": "SUSPENDED"
				},
				{
					"name": "PENDING DELETE",
					"value": "PENDING_DELETE"
				},
				{
					"name": "PENDING CREATE",
					"value": "PENDING_CREATE"
				},
				{
					"name": "MAINTENANCE",
					"value": "MAINTENANCE"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				},
				{
					"name": "ONLINE MAINTENANCE",
					"value": "ONLINE_MAINTENANCE"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "Suspension Reason",
			"name": "suspensionReason",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "If the instance state is SUSPENDED, the reason for the suspension.",
			"routing": {
				"send": {
					"property": "suspensionReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Update"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/addServerCa",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Add Server Ca"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Add Server Ca"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Add Server Ca"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/clone",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Clone"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the source as well as the clone Cloud SQL instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Clone"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "The ID of the Cloud SQL instance to be cloned (source). This does not include the project ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Clone"
					]
				}
			}
		},
		{
			"displayName": "Clone Context",
			"name": "cloneContext",
			"type": "json",
			"default": "{\n  \"binLogCoordinates\": {},\n  \"databaseNames\": [\n    null\n  ]\n}",
			"description": "Database instance clone context.",
			"routing": {
				"send": {
					"property": "cloneContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Clone"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/demoteMaster",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Demote Master"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Demote Master"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"required": true,
			"description": "Cloud SQL instance name.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Demote Master"
					]
				}
			}
		},
		{
			"displayName": "Demote Master Context",
			"name": "demoteMasterContext",
			"type": "json",
			"default": "{\n  \"replicaConfiguration\": {\n    \"mysqlReplicaConfiguration\": {}\n  }\n}",
			"description": "Database instance demote primary instance context.",
			"routing": {
				"send": {
					"property": "demoteMasterContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Demote Master"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/export",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Export"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the project that contains the instance to be exported.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Export"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Export"
					]
				}
			}
		},
		{
			"displayName": "Export Context",
			"name": "exportContext",
			"type": "json",
			"default": "{\n  \"bakExportOptions\": {},\n  \"csvExportOptions\": {},\n  \"databases\": [\n    null\n  ],\n  \"sqlExportOptions\": {\n    \"mysqlExportOptions\": {},\n    \"tables\": [\n      null\n    ]\n  }\n}",
			"description": "Database instance export context.",
			"routing": {
				"send": {
					"property": "exportContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Export"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/failover",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Failover"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Failover"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Failover"
					]
				}
			}
		},
		{
			"displayName": "Failover Context",
			"name": "failoverContext",
			"type": "json",
			"default": "{}",
			"description": "Database instance failover context.",
			"routing": {
				"send": {
					"property": "failoverContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Failover"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/import",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Import"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Import"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Import"
					]
				}
			}
		},
		{
			"displayName": "Import Context",
			"name": "importContext",
			"type": "json",
			"default": "{\n  \"bakImportOptions\": {\n    \"encryptionOptions\": {}\n  },\n  \"csvImportOptions\": {\n    \"columns\": [\n      null\n    ]\n  }\n}",
			"description": "Database instance import context.",
			"routing": {
				"send": {
					"property": "importContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Import"
					]
				}
			}
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}/listServerCas",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances List Server Cas"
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
						"Instances"
					],
					"operation": [
						"SQL Instances List Server Cas"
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
						"Instances"
					],
					"operation": [
						"SQL Instances List Server Cas"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/promoteReplica",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Promote Replica"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Promote Replica"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Promote Replica"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/resetSslConfig",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Reset SSL Config"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Reset SSL Config"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Reset SSL Config"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/restart",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Restart"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the project that contains the instance to be restarted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Restart"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Restart"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/restoreBackup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Restore Backup"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Restore Backup"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Restore Backup"
					]
				}
			}
		},
		{
			"displayName": "Restore Backup Context",
			"name": "restoreBackupContext",
			"type": "json",
			"default": "{}",
			"description": "Database instance restore from backup context. Backup context contains source instance id and project id.",
			"routing": {
				"send": {
					"property": "restoreBackupContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Restore Backup"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/rotateServerCa",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Rotate Server Ca"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Rotate Server Ca"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Rotate Server Ca"
					]
				}
			}
		},
		{
			"displayName": "Rotate Server Ca Context",
			"name": "rotateServerCaContext",
			"type": "json",
			"default": "{}",
			"description": "Instance rotate server CA context.",
			"routing": {
				"send": {
					"property": "rotateServerCaContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Rotate Server Ca"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/startReplica",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Start Replica"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Start Replica"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Start Replica"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/stopReplica",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Stop Replica"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Stop Replica"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Stop Replica"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/truncateLog",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Truncate Log"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"required": true,
			"description": "Project ID of the Cloud SQL project.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Truncate Log"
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
						"Instances"
					],
					"operation": [
						"SQL Instances Truncate Log"
					]
				}
			}
		},
		{
			"displayName": "Truncate Log Context",
			"name": "truncateLogContext",
			"type": "json",
			"default": "{}",
			"description": "Database Instance truncate log context.",
			"routing": {
				"send": {
					"property": "truncateLogContext",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Instances"
					],
					"operation": [
						"SQL Instances Truncate Log"
					]
				}
			}
		},
];
