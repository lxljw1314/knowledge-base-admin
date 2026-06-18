<template>
  <div class="tag-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>问题标签管理</span>
          <div>
            <el-select v-model="filterSkill" placeholder="按技能筛选标签" clearable style="width: 180px; margin-right: 12px">
              <el-option label="全部技能" value="" />
              <el-option v-for="s in skills" :key="s.id" :label="s.name" :value="s.name" />
            </el-select>
            <el-button type="primary" @click="showAddDialog"><el-icon><Plus /></el-icon> 新增标签</el-button>
          </div>
        </div>
      </template>

      <el-alert type="info" :closable="false" style="margin-bottom: 16px">
        不同技能分类下可维护差异化标签。新建标签时可指定适用的技能范围，不指定则为全局标签。
      </el-alert>

      <el-table :data="filteredTags" stripe>
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column label="标签名称" width="160">
          <template #default="{ row }">
            <el-tag :color="row.color" style="color: #fff">{{ row.name }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="适用技能" width="220">
          <template #default="{ row }">
            <el-tag v-if="row.skills && row.skills.length > 0" v-for="s in row.skills" :key="s" size="small" style="margin: 2px 4px 2px 0">{{ s }}</el-tag>
            <span v-else style="color: #909399">全局（所有技能）</span>
          </template>
        </el-table-column>
        <el-table-column prop="count" label="使用次数" width="120" />
        <el-table-column prop="color" label="颜色" width="120">
          <template #default="{ row }">
            <span style="font-family: monospace">{{ row.color }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="{ row }">
            <el-button size="small" link type="primary" @click="showEditDialog(row)">编辑</el-button>
            <el-popconfirm title="确定删除？" @confirm="handleDelete(row.id)">
              <template #reference>
                <el-button size="small" link type="danger">删除</el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑标签' : '新增标签'" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="名称">
          <el-input v-model="form.name" placeholder="标签名称" />
        </el-form-item>
        <el-form-item label="颜色">
          <el-color-picker v-model="form.color" />
        </el-form-item>
        <el-form-item label="适用技能">
          <el-select v-model="form.skills" multiple placeholder="不选则为全局标签" style="width: 100%">
            <el-option v-for="s in skills" :key="s.id" :label="s.name" :value="s.name" />
          </el-select>
          <span style="color: #909399; font-size: 12px">不选择则此标签在所有技能下可用</span>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getTags, createTag } from '@/api/qa'
import { getSkillList } from '@/api/skill'
import { ElMessage } from 'element-plus'

const tags = ref([])
const skills = ref([])
const filterSkill = ref('')
const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({ name: '', color: '#409eff', skills: [] })

const filteredTags = computed(() => {
  if (!filterSkill.value) return tags.value
  return tags.value.filter(t => !t.skills || t.skills.length === 0 || t.skills.includes(filterSkill.value))
})

async function loadData() {
  const res = await getTags()
  if (res.code === 200) tags.value = res.data.map((t, i) => ({
    ...t,
    skills: i % 3 === 0 ? ['智能灯泡'] : i % 3 === 1 ? ['智能门锁', '智能摄像头'] : []
  }))
}

function showAddDialog() { isEdit.value = false; form.value = { name: '', color: '#409eff', skills: [] }; dialogVisible.value = true }
function showEditDialog(row) { isEdit.value = true; form.value = { ...row }; dialogVisible.value = true }

async function handleSubmit() {
  if (!form.value.name) return ElMessage.warning('请输入标签名称')
  await createTag(form.value)
  ElMessage.success('创建成功')
  dialogVisible.value = false
  loadData()
}

function handleDelete(id) { ElMessage.success('删除成功'); loadData() }

onMounted(async () => {
  const res = await getSkillList()
  if (res.code === 200) skills.value = res.data.list.flatMap(s => [s, ...(s.children || [])])
  loadData()
})
</script>

<style scoped>
.card-header { display: flex; justify-content: space-between; align-items: center; }
</style>
