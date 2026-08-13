# Requirements Notes

This milestone follows the CIS 4327 pre-semester assignment's administrative use cases while deliberately implementing only the requested foundation.

Implementation assumption: the source requirements do not define complete opportunity fields. The starter opportunity model uses name, description, center, location, dates, needed skills, number of volunteers, status, and creation time. The team should confirm or revise these fields before implementing opportunity forms.

The default volunteer filter is `Approved/Pending Approval`, matching the supplied use case. Password hashes and sensitive document-on-file indicators are never returned by the volunteer list endpoint.

