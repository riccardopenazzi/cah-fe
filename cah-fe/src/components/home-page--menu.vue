<template>
	<v-container fluid class="home-page--menu--wrapper fill-height d-flex flex-column">
		<v-row class="ma-0">
			<v-col>
				<div class="title">CARD AGAINST HUMANITY</div>
			</v-col>
		</v-row>

		<v-row class="action-container ma-0 flex-grow-1 d-flex justify-center">
			<v-col cols="12">
				<v-btn
						color="primary"
						class="mb-8"
						block
						@click="onCreateRoomClick">
					Crea una stanza
				</v-btn>

				<v-text-field label="Codice stanza" outlined></v-text-field>
				<v-btn color="secondary" block>Entra in una stanza</v-btn>
			</v-col>
		</v-row>
	</v-container>
</template>

<script lang="ts">
import { useRouter } from 'vue-router';

export default {
	data() {
		return {

		}
	},
	computed: {

	},
	methods: {
		onCreateRoomClick() {
			this.$router.push({ name: 'CreateRoom' });
		},

	},
	mounted() {

	},
	watch: {

	},
	components: {

	},
}
</script>

<style>
.home-page--menu--wrapper {
	background-color: #121212;
	color: white;
	text-align: center;
	min-height: 100vh;

	.title {
		font-size: 1.5rem;
		font-weight: bold;
		margin-top: 1.5rem;
	}

	.action-container {
		width: 100%;
		max-width: 420px;
	}
}
</style>
