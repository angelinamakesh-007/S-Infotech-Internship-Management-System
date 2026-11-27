"""
Choice lists used by the internship application.

NOTE: The original S Infotech website does not publish a list of internship
domains. The domains below are taken from the company's published SERVICES so
that nothing is invented. Edit this list (and frontend/src/data/internshipOptions.js)
once the company confirms its official internship domains.
"""

DOMAIN_CHOICES = [
    ("Software Development", "Software Development"),
    ("E-Commerce", "E-Commerce"),
    ("Mobile App Development", "Mobile App Development"),
    ("Search Engine Optimization", "Search Engine Optimization"),
    ("Digital Marketing", "Digital Marketing"),
    ("Social Media Management", "Social Media Management"),
    ("Other", "Other"),
]

MODE_CHOICES = [("Online", "Online"), ("Offline", "Offline"), ("Hybrid", "Hybrid")]

DURATION_CHOICES = [
    ("1 month", "1 month"),
    ("2 months", "2 months"),
    ("3 months", "3 months"),
    ("6 months", "6 months"),
]

GENDER_CHOICES = [
    ("Male", "Male"),
    ("Female", "Female"),
    ("Other", "Other"),
    ("Prefer not to say", "Prefer not to say"),
]

YEAR_CHOICES = [
    ("1st year", "1st year"),
    ("2nd year", "2nd year"),
    ("3rd year", "3rd year"),
    ("4th year", "4th year"),
    ("Final year", "Final year"),
    ("Graduated", "Graduated"),
]
