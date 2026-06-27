import { db } from '../src/lib/db'

async function main() {
  console.log('🧹 Cleaning database for fresh SCANARA launch...')
  
  const [views, bookmarks, comments, votes, solutions, scenarios, activities, mentorships] = await Promise.all([
    db.scenarioView.deleteMany({}),
    db.bookmark.deleteMany({}),
    db.comment.deleteMany({}),
    db.vote.deleteMany({}),
    db.solution.deleteMany({}),
    db.scenario.deleteMany({}),
    db.activity.deleteMany({}),
    db.mentorship.deleteMany({}),
  ])
  
  console.log(`  ✓ Deleted ${views.count} views, ${bookmarks.count} bookmarks, ${comments.count} comments`)
  console.log(`  ✓ Deleted ${votes.count} votes, ${solutions.count} solutions, ${scenarios.count} scenarios`)
  console.log(`  ✓ Deleted ${activities.count} activities, ${mentorships.count} mentorships`)
  
  await db.userAchievement.deleteMany({})
  console.log('  ✓ Cleared user achievements')
  
  // Reset all users to fresh state
  await db.user.updateMany({ data: { xp: 0, level: 1, streak: 0 } })
  console.log('  ✓ Reset all user progress')
  
  console.log('✅ Database is now clean — fresh platform launch state')
}

main().catch(console.error).finally(() => db.$disconnect())
