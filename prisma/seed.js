const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  const org = await prisma.organization.upsert({
    where: { slug: 'demo-org' },
    update: {},
    create: {
      name: 'Demo Organization',
      slug: 'demo-org',
      domain: null,
      orgCode: 'DEMO123',
    },
  });

  const adminEmail = 'admin@demo.org';
  const passwordHash = await bcrypt.hash('Admin@123', 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: 'Demo Admin',
      email: adminEmail,
      passwordHash,
      role: 'ADMIN',
      organizationId: org.id,
    },
  });

  const student = await prisma.student.upsert({
    where: { organizationId_enrollmentNo: { organizationId: org.id, enrollmentNo: 'ENR001' } },
    update: {},
    create: {
      organizationId: org.id,
      name: 'John Doe',
      email: 'john@example.com',
      enrollmentNo: 'ENR001',
      status: 'ACTIVE',
    },
  });

  await prisma.feeInvoice.create({
    data: {
      organizationId: org.id,
      studentId: student.id,
      amountCents: 100000,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      status: 'PENDING',
    },
  });

  console.log('Seed completed. Org code: DEMO123, admin: admin@demo.org / Admin@123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
