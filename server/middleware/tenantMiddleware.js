export const tenantGuard = (req, res, next) => {
  if (!req.user.college) {
    return res.status(403).json({ message: 'Tenant missing' })
  }
  next()
}
