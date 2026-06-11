import type { INodeProperties } from 'n8n-workflow';

export const databasesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					]
				}
			},
			"options": [
				{
					"name": "SQL Databases List",
					"value": "SQL Databases List",
					"action": "SQL Databases List",
					"description": "Lists databases in the specified Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/databases"
						}
					}
				},
				{
					"name": "SQL Databases Insert",
					"value": "SQL Databases Insert",
					"action": "SQL Databases Insert",
					"description": "Inserts a resource containing information about a database inside a Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/databases"
						}
					}
				},
				{
					"name": "SQL Databases Delete",
					"value": "SQL Databases Delete",
					"action": "SQL Databases Delete",
					"description": "Deletes a database from a Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/databases/{{$parameter[\"database\"]}}"
						}
					}
				},
				{
					"name": "SQL Databases Get",
					"value": "SQL Databases Get",
					"action": "SQL Databases Get",
					"description": "Retrieves a resource containing information about a database inside a Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/databases/{{$parameter[\"database\"]}}"
						}
					}
				},
				{
					"name": "SQL Databases Patch",
					"value": "SQL Databases Patch",
					"action": "SQL Databases Patch",
					"description": "Partially updates a resource containing information about a database inside a Cloud SQL instance. This method supports patch semantics.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/databases/{{$parameter[\"database\"]}}"
						}
					}
				},
				{
					"name": "SQL Databases Update",
					"value": "SQL Databases Update",
					"action": "SQL Databases Update",
					"description": "Updates a resource containing information about a database inside a Cloud SQL instance.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/sql/v1beta4/projects/{{$parameter[\"project\"]}}/instances/{{$parameter[\"instance\"]}}/databases/{{$parameter[\"database\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}/databases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases List"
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
						"Databases"
					],
					"operation": [
						"SQL Databases List"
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
						"Databases"
					],
					"operation": [
						"SQL Databases List"
					]
				}
			}
		},
		{
			"displayName": "POST /sql/v1beta4/projects/{project}/instances/{instance}/databases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
					]
				}
			}
		},
		{
			"displayName": "Charset",
			"name": "charset",
			"type": "string",
			"default": "",
			"description": "The Cloud SQL charset value.",
			"routing": {
				"send": {
					"property": "charset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
					]
				}
			}
		},
		{
			"displayName": "Collation",
			"name": "collation",
			"type": "string",
			"default": "",
			"description": "The Cloud SQL collation value.",
			"routing": {
				"send": {
					"property": "collation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "This field is deprecated and will be removed from a future version of the API.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"type": "string",
			"default": "",
			"description": "The name of the Cloud SQL instance. This does not include the project ID.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "",
			"description": "This is always `sql#database`.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
					]
				}
			}
		},
		{
			"displayName": "Sqlserver Database Details",
			"name": "sqlserverDatabaseDetails",
			"type": "json",
			"default": "{}",
			"description": "Represents a Sql Server database on the Cloud SQL instance.",
			"routing": {
				"send": {
					"property": "sqlserverDatabaseDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Insert"
					]
				}
			}
		},
		{
			"displayName": "DELETE /sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Delete"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Delete"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Delete"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"required": true,
			"description": "Name of the database to be deleted in the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Get"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Get"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Get"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"required": true,
			"description": "Name of the database in the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"required": true,
			"description": "Name of the database to be updated in the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Charset",
			"name": "charset",
			"type": "string",
			"default": "",
			"description": "The Cloud SQL charset value.",
			"routing": {
				"send": {
					"property": "charset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Collation",
			"name": "collation",
			"type": "string",
			"default": "",
			"description": "The Cloud SQL collation value.",
			"routing": {
				"send": {
					"property": "collation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "This field is deprecated and will be removed from a future version of the API.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"type": "string",
			"default": "",
			"description": "The name of the Cloud SQL instance. This does not include the project ID.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "",
			"description": "This is always `sql#database`.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "Sqlserver Database Details",
			"name": "sqlserverDatabaseDetails",
			"type": "json",
			"default": "{}",
			"description": "Represents a Sql Server database on the Cloud SQL instance.",
			"routing": {
				"send": {
					"property": "sqlserverDatabaseDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Patch"
					]
				}
			}
		},
		{
			"displayName": "PUT /sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
					]
				}
			}
		},
		{
			"displayName": "Database",
			"name": "database",
			"required": true,
			"description": "Name of the database to be updated in the instance.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
					]
				}
			}
		},
		{
			"displayName": "Charset",
			"name": "charset",
			"type": "string",
			"default": "",
			"description": "The Cloud SQL charset value.",
			"routing": {
				"send": {
					"property": "charset",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
					]
				}
			}
		},
		{
			"displayName": "Collation",
			"name": "collation",
			"type": "string",
			"default": "",
			"description": "The Cloud SQL collation value.",
			"routing": {
				"send": {
					"property": "collation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
					]
				}
			}
		},
		{
			"displayName": "Etag",
			"name": "etag",
			"type": "string",
			"default": "",
			"description": "This field is deprecated and will be removed from a future version of the API.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
					]
				}
			}
		},
		{
			"displayName": "Instance",
			"name": "instance",
			"type": "string",
			"default": "",
			"description": "The name of the Cloud SQL instance. This does not include the project ID.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "",
			"description": "This is always `sql#database`.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
					]
				}
			}
		},
		{
			"displayName": "Project",
			"name": "project",
			"type": "string",
			"default": "",
			"description": "The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable.",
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
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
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
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
					]
				}
			}
		},
		{
			"displayName": "Sqlserver Database Details",
			"name": "sqlserverDatabaseDetails",
			"type": "json",
			"default": "{}",
			"description": "Represents a Sql Server database on the Cloud SQL instance.",
			"routing": {
				"send": {
					"property": "sqlserverDatabaseDetails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Databases"
					],
					"operation": [
						"SQL Databases Update"
					]
				}
			}
		},
];
