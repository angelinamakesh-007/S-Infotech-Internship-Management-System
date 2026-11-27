"""Project package.

PyMySQL is registered as the MySQL driver so that no C compiler or system
libraries are needed (this makes setup easy on Windows, macOS and Linux).
"""
import pymysql

pymysql.install_as_MySQLdb()
